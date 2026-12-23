/* Cabbage BD headless-Chromium smoke test (CDP, same mechanism as brinjal-bd).
   Run from project root: node tests/smoke.js */
"use strict";
const { spawn } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

async function main() {
  const shell = fs.readdirSync(path.join(os.homedir(), ".cache/ms-playwright"))
    .find(d => d.startsWith("chromium_headless_shell"));
  const bin = path.join(os.homedir(), ".cache/ms-playwright", shell, "chrome-linux", "headless_shell");
  const url = "file://" + path.resolve(__dirname, "..", "index.html");
  let pass = 0, fail = 0;
  const check = (n, ok) => { ok ? pass++ : fail++; console.log(ok ? "ok" : "FAIL", n); };

  for (const width of [1280, 390]) {
    const port = 9961 + (width % 20);
    const chrome = spawn(bin, ["--headless", "--no-sandbox", "--disable-gpu",
      `--remote-debugging-port=${port}`, "about:blank"], { stdio: "ignore" });
    try {
      let targets;
      for (let i = 0; i < 50; i++) {
        try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; }
        catch { await new Promise(r => setTimeout(r, 200)); }
      }
      const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
      await new Promise(r => ws.onopen = r);
      let id = 0;
      const pending = new Map(), errors = [], net = [];
      ws.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
        if (m.method === "Runtime.exceptionThrown") errors.push(m.params.exceptionDetails.text);
        if (m.method === "Network.requestWillBeSent" && /^https?:/.test(m.params.request.url)) net.push(m.params.request.url);
      };
      const send = (method, params = {}) => new Promise(res => {
        const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method, params }));
      });
      await send("Runtime.enable"); await send("Network.enable"); await send("Page.enable");
      await send("Emulation.setDeviceMetricsOverride",
        { width, height: 900, deviceScaleFactor: 1, mobile: width < 500 });
      await send("Page.navigate", { url });
      await new Promise(r => setTimeout(r, 700));
      const ev = async expr => {
        const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
        return r.result && r.result.result && r.result.result.value;
      };
      await ev(`localStorage.clear();location.reload()`);
      await new Promise(r => setTimeout(r, 500));

      check(`${width} title`, await ev(`document.title.includes("Cabbage BD")`));
      check(`${width} 6 tabs`, await ev(`document.querySelectorAll("#tabs button").length===6`));
      check(`${width} 8 fact cards`, await ev(`document.querySelectorAll("#app .card").length===8`));
      check(`${width} badhacopy visible`, await ev(`document.body.textContent.includes("বাঁধাকপি")`));
      check(`${width} honest-numbers card`, await ev(`document.body.textContent.includes("14.33")`));
      check(`${width} no overflow`, await ev(`document.documentElement.scrollWidth<=${width}+1`));

      await ev(`document.querySelector('[data-tab="varieties"]').click()`);
      check(`${width} 6 varieties`, await ev(`document.querySelectorAll("#list .card").length===6`));
      await ev(`const i=document.getElementById("q");i.value="Atlas";i.dispatchEvent(new Event("input"))`);
      check(`${width} variety search`, await ev(`document.querySelectorAll("#list .card").length===1`));
      await ev(`const i2=document.getElementById("q");i2.value="";i2.dispatchEvent(new Event("input"));
                const s=document.getElementById("typeFilter");s.value="hybrid";s.dispatchEvent(new Event("change"))`);
      check(`${width} variety filter`, await ev(`document.querySelectorAll("#list .card").length===3`));
      await ev(`document.querySelector("[data-fav]").click()`);
      check(`${width} favourite persisted`, await ev(`JSON.parse(localStorage.getItem("cabbage-favs")).length===1`));

      await ev(`document.querySelector('[data-tab="planner"]').click();document.getElementById("calc").click()`);
      check(`${width} planner calc`, await ev(`document.getElementById("out").textContent.includes("1,498")`));
      await ev(`document.getElementById("decimal").value="0";document.getElementById("calc").click()`);
      check(`${width} planner validation`, await ev(`document.querySelector("#out .err")!==null`));
      await ev(`document.getElementById("checkDate").click()`);
      check(`${width} date checker`, await ev(`document.getElementById("dout").textContent.includes("→")`));

      await ev(`document.querySelector('[data-tab="kitchen"]').click();document.getElementById("kcalc").click()`);
      check(`${width} kitchen calc`, await ev(`document.getElementById("kout").textContent.includes("36.60")`));
      check(`${width} 4 tip cards`, await ev(`document.querySelectorAll("#app .grid .card").length===4`));
      await ev(`document.getElementById("grams").value="9999";document.getElementById("kcalc").click()`);
      check(`${width} kitchen validation`, await ev(`document.querySelector("#kout .err")!==null`));

      await ev(`document.querySelector('[data-tab="log"]').click()`);
      check(`${width} empty log`, await ev(`!!document.querySelector("#app .empty")`));
      await ev(`document.getElementById("add").click()`);
      check(`${width} log persisted`, await ev(`JSON.parse(localStorage.getItem("cabbage-log")).length===1`));
      check(`${width} log totals`, await ev(`document.body.textContent.includes("60.0 kg")`));

      await ev(`document.querySelector('[data-tab="quiz"]').click()`);
      check(`${width} quiz 32 options`, await ev(`document.querySelectorAll("#app input[type=radio]").length===32`));
      await ev(`document.querySelectorAll("#app input[type=radio]")[1].click()`);
      check(`${width} quiz instant feedback`, await ev(`document.getElementById("fb0").textContent.length>0`));
      await ev(`document.getElementById("check").click()`);
      check(`${width} quiz score`, await ev(`document.getElementById("score").textContent.includes("/")`));
      check(`${width} best score persisted`, await ev(`localStorage.getItem("cabbage-best")!==null`));

      await ev(`document.getElementById("langBtn").click()`);
      check(`${width} bangla toggle`, await ev(`document.documentElement.lang==="bn"&&document.body.textContent.includes("বাঁধাকপি")`));
      check(`${width} bengali digits`, await ev(`/[০-৯]/.test(document.body.textContent)`));
      check(`${width} lang persisted`, await ev(`JSON.parse(localStorage.getItem("cabbage-lang"))==="bn"`));
      check(`${width} no overflow bn`, await ev(`document.documentElement.scrollWidth<=${width}+1`));

      check(`${width} 0 page errors`, errors.length === 0);
      if (errors.length) console.log(errors);
      check(`${width} 0 network`, net.length === 0);
      ws.close();
    } finally { chrome.kill("SIGKILL"); }
  }
  console.log(`${pass}/${pass + fail} smoke tests passed`);
  process.exit(fail ? 1 : 0);
}
main().catch(e => { console.error(e); process.exit(1); });
