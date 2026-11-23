import json
import os
from pathlib import Path
from random import Random

from app import create_app
from app.adapters.graph_adapter import GraphAdapter
from app.domain.graph.book_c_subset import run_book
from app.services.graph_structure_service import GraphStructureService as Service
from app.services.session_service import SESSION_KEY

EDGES=[[5,1,6],[10,2,8],[4,3,2],[8,4,2],[6,5,1],[10,7,1],[5,8,3],[1,9,6],[3,10,2],[6,7,18],[5,7,11],[7,2,9],[6,4,5],[5,4,10],[8,9,15],[1,10,20],[9,10,18],[8,10,5],[4,10,20]]
ORDER=[[6,5,1],[5,8,3],[8,4,2],[4,3,2],[3,10,2],[10,7,1],[5,1,6],[1,9,6],[10,2,8]]
C_RETURN=[[5,1,6],[10,2,8],[4,3,2],[8,4,2],[6,5,1],[10,7,1],[5,8,3],[1,9,6],[3,10,2]]

def history(vertices, edges, directed=False):
    ops=[('create_graph',{'directed':directed})]
    ops.extend(('insert_vertex',{'vertex':v}) for v in vertices)
    ops.extend(('insert_edge',{'origin':a,'target':b,'weight':w}) for a,b,w in edges)
    return [dict(operation=name,payload=p,source_contract='graph-book/v1') for name,p in ops]

def crosses(tree, vertices, edges, start):
    seen={start}
    for a,b,w in tree:
        assert a in seen and b not in seen
        assert [a,b,w] in edges or [b,a,w] in edges
        assert w==min(we for x,y,we in edges if (x in seen)!=(y in seen))
        seen.add(b)
    assert seen==set(vertices)

def test_screenshot_normal_without_trace_and_http_render_input(tmp_path):
    app=create_app()
    c=app.test_client()
    with c.session_transaction() as session:
        session[SESSION_KEY]={'graph::graph':history(range(1,11),EDGES)}
    path='/graph/graph/operate'
    p={'operation':'run_prim','payload':{'start':6}}
    # No partial result should be recorded by a step request over budget.
    rejected=c.post(path,json={**p,'execution_mode':'step'}).get_json()
    assert not rejected['success'] and rejected['preserve_session']
    assert not rejected['trace_available'] and rejected['trace_event_limit']==4000
    normal=c.post(path,json={**p,'execution_mode':'normal'})
    assert normal.status_code==200
    data=normal.get_json(); r=data['result']
    assert not data['trace_available'] and data['execution_trace'] is None
    assert r['mst_selection_edges']==ORDER
    assert r['mst_edges']==C_RETURN and r['total_weight']==31
    assert data['visual_state']['last_result']['result']==r
    assert Service.get_view_model('graph',data['history'])['visual_state']==data['visual_state']
    k=c.post(path,json={'operation':'run_kruskal','payload':{},'execution_mode':'normal'}).get_json()
    assert k['success'] and k['result']['total_weight']==31 and 'mst_selection_edges' not in k['result']
    canon=lambda seq:{(min(a,b),max(a,b),w) for a,b,w in seq}
    assert canon(ORDER)==canon(k['result']['mst_edges'])==canon(C_RETURN)
    if out := os.environ.get('PRIM_QA_JSON'):
        Path(out).write_text(json.dumps({'prim':data['visual_state'],'kruskal':k['visual_state']}),encoding='utf-8')

def test_small_step_and_normal_have_same_selection_and_real_trace():
    h=history([1,2,3],[[1,2,9],[1,3,1],[3,2,2]])
    args=('graph','run_prim',{'start':1},h)
    normal=Service.execute_operation(*args,execution_mode='normal')
    step=Service.execute_operation(*args,execution_mode='step')
    assert step['success'] and step['trace_available'] and step['execution_trace']['steps']
    assert normal['result']==step['result']
    assert step['result']['mst_selection_edges']==[[1,3,1],[3,2,2]]
    assert step['result']['mst_edges']==[[3,2,2],[1,3,1]]
    assert step['execution_trace']['steps'][-1]['state_after']['last_result']['result']==step['result']

def test_valid_frontier_across_permutations_starts_ties_and_negative_weights():
    rng=Random(151)
    for _ in range(8):
        nodes=[-4,0,2,23,99];rng.shuffle(nodes)
        edges=[[nodes[i],nodes[j],rng.choice([-6,-2,0,0,3])] for i in range(5) for j in range(i+1,5)]
        adapter=GraphAdapter()
        for record in history(nodes,edges):
            assert adapter.execute(record['operation'],record['payload'])['success']
        for start in (nodes[0],nodes[-1]):
            data=adapter.execute('run_prim',{'start':start})
            assert data['success']
            r=data['result']; crosses(r['mst_selection_edges'],nodes,edges,start)
            assert sorted(r['mst_selection_edges'])==sorted(r['mst_edges'])
            assert sum(e[2] for e in r['mst_selection_edges'])==r['total_weight']

def test_singleton_disconnected_directed_and_missing_root():
    for h,start,ok in [(history([1],[]),1,True),
                       (history([1,2,3],[[1,2,1]]),1,False),
                       (history([1,2],[[1,2,1]],directed=True),1,False),
                       (history([1,2],[[1,2,1]]),9,False)]:
        data=Service.execute_operation('graph','run_prim',{'start':start},h,execution_mode='normal')
        assert data['success']==ok
        if ok: assert data['result']['mst_selection_edges']==[] and data['result']['total_weight']==0
        else: assert 'mst_selection_edges' not in data['result']

def test_normal_capture_preserves_c_events_result_and_ownership():
    edges=[[1,2,8],[2,1,8],[1,3,-1],[3,1,-1],[3,2,2],[2,3,2]]
    kwargs=dict(vertices=[1,2,3],arcs=edges,arguments=(1,))
    plain=run_book('grafo_prim',**kwargs)
    trace=run_book('grafo_prim',trace=True,**kwargs)
    assert plain['events']==[] and plain['transitions']==[]
    assert plain['prim_visit_order']==trace['prim_visit_order']==[1,3,2]
    assert plain['call_event_count']==trace['call_event_count']
    assert plain['result_items']==trace['result_items']==[[3,2,2],[1,3,-1]]
    assert plain['ownership']==trace['ownership']=='owned'
