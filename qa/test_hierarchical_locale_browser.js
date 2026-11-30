"use strict";

// Local browser smoke. Launch VisualStruct before running; these are isolated
// sessions. Use a locally installed Chromium and the Playwright package path.
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = process.env.VISUALSTRUCT_QA_URL || "http://127.0.0.1:5075";

function snapshot() {
  return {
    cursor: document.querySelector("#hier-sim-counter").textContent.match(/\d+\/\d+/)?.[0],
    operation: document.querySelector("#operation-select").value,
    input: document.querySelector("#h-field-value")?.value,
    raw: document.querySelector("#op-pseudocode").dataset.rawCode,
    history: document.querySelector("#action-history").dataset.rawCode,
    stdout: document.querySelector("#hier-printf-console").dataset.consoleCopy,
    level: document.querySelector("#hier-learning-level").value,
    compareCursor: document.querySelector("#hier-compare-progress").value,
    roots: [...document.querySelectorAll("[data-comparison-root]")].map(el => el.dataset.comparisonRoot),
    document: window.__hierQAState,
  };
}

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_BINARY,
    args: ["--no-sandbox"],
  });
  try {
    for (const [structure,title,versus] of [
      ["abb","BST","abb-avl"],["avl","AVL","avl-red-black"],
      ["red_black","Red–Black Tree","red-black-abb"],["binary_heap","Binary Heap","heap-abb"],
    ]) {
      const context = await browser.newContext({ viewport:{width:1368,height:900} });
      const page = await context.newPage();
      const errors = [], posts = [];
      page.on("pageerror", e => errors.push(e.message));
      page.on("request", r => { if (r.method() === "POST") posts.push([r.url(),r.postDataJSON()]); });
      await page.goto(`${base}/hierarchical/${structure}?lang=en&qa=hier#hier-step-mode`);
      await page.locator('#operation-select option').first().waitFor({state:"attached"});
      assert.match(await page.title(), new RegExp(title));
      assert.equal(await page.locator("#hier-sim-play").textContent(),"Run operation");
      assert.equal(await page.locator('#operation-select option[value=insertar]').textContent(),"Insert");
      assert.equal(await page.locator('label[for=h-field-value]').textContent(),"Value");
      assert.match(await page.locator("#hier-visual-region h3").textContent(),/Visualize and run/);
      await page.selectOption("#hier-learning-level","advanced");
      await page.fill("#h-field-value","42");
      await page.click("#hier-step-mode");
      const response = page.waitForResponse(r => r.url().endsWith("/operate") && r.request().method()==="POST");
      await page.click("#hier-sim-play");
      const first = await (await response).json();
      assert(first.success && first.execution_trace.steps.length > 0);
      assert.equal(first.execution_trace.operation_name,"insertar");
      assert.match(first.message,/Se insertó 42/); // original response remains untouched.
      await page.click("#hier-sim-step");
      await page.waitForFunction(() => /Step: 1\//.test(document.querySelector("#hier-sim-counter").textContent));
      assert.match(await page.locator("#message-box").textContent(),/Insertion ready/);
      assert.match(await page.locator("#hier-level-guide").textContent(),/Advanced/);
      const memoryText = {
        avl: ["[data-avl-insert-graph]", /Live allocations have stable identities/, /Reservas vivas e identidades estables/],
        red_black: ["[data-rbt-insert-graph]", /reachable in this view/, /alcanzables en la proyección/],
        binary_heap: ["[data-heap-clear-storage]", /Symbolic identities; never read a freed buffer/, /Identidades simbólicas; nunca leer un buffer liberado/],
      }[structure];
      if (memoryText) assert.match(await page.locator(memoryText[0]).textContent(), memoryText[1]);
      await page.evaluate(()=>{window.__hierQAState="still same document";});
      const en = await page.evaluate(snapshot);
      assert(en.raw && en.history);
      await page.locator('.vh-languages a[hreflang=es]').click();
      await page.waitForFunction(()=>document.documentElement.dataset.vsLocale==="es");
      assert.equal(await page.locator("#hier-sim-play").textContent(),"Ejecutar operación");
      assert.match(await page.locator("#message-box").textContent(),/Inserción preparada/);
      assert.match(await page.locator("#hier-level-guide").textContent(),/Avanzado/);
      if (memoryText) assert.match(await page.locator(memoryText[0]).textContent(), memoryText[2]);
      assert.equal(await page.locator('#hier-learning-level option[value=advanced]').textContent(),"Avanzado");
      assert.match(await page.locator('#hier-step-mode').textContent(),/Cerrar paso a paso/);
      assert.equal(new URL(page.url()).hash,"#hier-step-mode");
      assert.equal(new URL(page.url()).searchParams.get("qa"),"hier");
      assert.deepEqual(await page.evaluate(snapshot),en);
      assert.equal(posts.length,1);
      await page.locator('.vh-languages a[hreflang=en]').click();
      await page.waitForFunction(()=>document.documentElement.dataset.vsLocale==="en");
      assert.deepEqual(await page.evaluate(snapshot),en);
      await page.click("#hier-step-mode");
      await page.selectOption("#operation-select","insertar");
      await page.fill("#h-field-value",structure==="binary_heap"?"2147483648":"42");
      const invalid = page.waitForResponse(r => r.url().endsWith("/operate") && r.request().method()==="POST");
      await page.click("#hier-sim-play");
      assert.equal((await invalid).status(),400);
      await page.waitForFunction(() => document.querySelector("#message-box").classList.contains("error"));
      assert.match(await page.locator("#message-box").textContent(), structure==="binary_heap" ? /32-bit C int/ : /42 already exists/);
      await page.click("#hier-understand-toggle");
      await page.locator('#hier-compare-kind').evaluate(el => {el.closest('details').open = true;});
      await page.selectOption("#hier-compare-kind",versus);
      await page.fill("#hier-compare-values","10, 5, 20");
      const responseCompare = page.waitForResponse(r => r.url().endsWith("/compare"));
      await page.click("#hier-compare-run");
      assert((await (await responseCompare).json()).success);
      await page.waitForSelector(".hier-compare-card");
      await page.click("#hier-compare-next");
      const compared = await page.evaluate(snapshot);
      assert.equal(compared.compareCursor,"1");
      assert.match(await page.locator("#hier-compare-position-label").textContent(),/Step 2 of 3/);
      await page.locator('.vh-languages a[hreflang=es]').click();
      await page.waitForFunction(()=>document.documentElement.dataset.vsLocale==="es");
      assert.deepEqual(await page.evaluate(snapshot),compared);
      assert.match(await page.locator("#hier-compare-position-label").textContent(),/Paso 2 de 3/);
      assert.match(await page.locator("#message-box").textContent(),structure==="binary_heap"?/int de C de 32 bits/:/42 ya existe/);
      assert.equal(posts.length,3);
      assert.deepEqual(errors,[]);
      console.log(`PASS ${structure}: real ES/EN switch, active trace/C/stdout/input and compare cursor preserved; status 400 localized; 3 expected POSTs`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode = 1; });
