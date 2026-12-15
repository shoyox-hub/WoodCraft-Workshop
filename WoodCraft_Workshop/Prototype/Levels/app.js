(function () {
  "use strict";
  const api = window.WoodCraftLevels;
  const measurement = window.WoodCraftMeasurement;
  const $ = (id) => document.getElementById(id);
  const state = { unlocked: 0, completed: [], measured: [], cut: [], assembled: [], level: 0 };
  const levelMeta = [
    ["Order & stock", "LG-01 · Wood identification", "Review order WC-001 and confirm that the required Pine board and panel are available."],
    ["Workshop safety", "LG-06 · Workshop safety", "Before any simulated tool activity, identify the basic protective equipment and keep the work area clear."],
    ["Measure & mark", "LG-02 · Material measurement", "Read the chair cut list and enter the exact length, width and thickness for each component group."],
    ["Prepare cuts", "LG-03 · Cutting techniques", "Use the completed measurements to prepare each component group in a guided, non-operational cutting activity."],
    ["Assembly", "LG-04 · Furniture assembly", "Add the chair parts in order. Start by adding all four legs together."],
    ["Finish & inspect", "LG-05 · Surface finishing", "Complete the simulated surface-preparation step, choose a sample finish and inspect the chair."]
  ];
  const componentLabel = (id) => api.COMPONENTS.find((item) => item.id === id)?.name || id;
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  function feedback(message, good) {
    $("feedback").hidden = false;
    $("feedback").textContent = message;
    $("feedback").className = "feedback " + (good ? "good" : "notice");
  }
  function updateProgress() {
    $("progress-count").textContent = state.completed.length + " / 6 levels complete";
    $("progress-stage").textContent = "Level " + (state.level + 1) + " · " + levelMeta[state.level][0];
    $("progress-fill").style.width = (state.completed.length / 6 * 100) + "%";
    document.querySelectorAll(".level-tab").forEach((tab, index) => {
      tab.disabled = index > state.unlocked;
      tab.classList.toggle("active", index === state.level);
      tab.classList.toggle("done", state.completed.includes(index));
    });
  }
  function showLevel(index) {
    if (index > state.unlocked || index < 0 || index > 5) return;
    state.level = index;
    document.body.classList.toggle("assembly-mode", index === 4);
    $("level-number").textContent = "LEVEL 0" + (index + 1);
    $("level-goal").textContent = levelMeta[index][1];
    $("level-description").textContent = index === 4 ? "Add the chair parts in order." : levelMeta[index][2];
    $("level-title").textContent = levelMeta[index][0];
    $("complete-level").hidden = state.completed.includes(index) || (index === 4 && state.assembled.length !== api.ASSEMBLY_ORDER.length);
    $("next-level").hidden = !state.completed.includes(index) || index === 5;
    renderContent();
    updateProgress();
    feedback(state.completed.includes(index) ? "Level complete. You can review it or continue." : "Complete the activity below, then submit this level.", state.completed.includes(index));
    if (index === 4 && !state.completed.includes(index)) $("feedback").hidden = true;
  }
  function renderContent() {
    const panel = $("level-content");
    if (state.level === 0) {
      panel.innerHTML = `
        <div class="order-summary visual-order"><div><span class="visual-icon">📋</span><small>ORDER</small><strong>WC-001</strong></div><div><span class="visual-icon">🪑</span><small>MAKE</small><strong>1 chair</strong></div><div><span class="visual-icon">🌲</span><small>WOOD</small><strong>Pine</strong></div></div>
        <h3>Find these two Pine supplies</h3>
        <div class="stock-cards">
          <article class="stock-card"><span class="stock-icon">▤</span><div><b>Pine board</b><small>ST-P01 · 4 available</small></div><strong>BOARD</strong></article>
          <article class="stock-card"><span class="stock-icon">▧</span><div><b>Pine panel</b><small>ST-P02 · 1 available</small></div><strong>PANEL</strong></article>
        </div>
        <div class="field-row stock-selects"><label>① Select the board<select id="board-stock"><option value="">Choose Pine board</option><option value="ST-P01">ST-P01 · Pine board</option></select></label><label>② Select the panel<select id="panel-stock"><option value="">Choose Pine panel</option><option value="ST-P02">ST-P02 · Pine panel</option></select></label></div>
        <p class="hint">Choose one of each to continue.</p>`;
    } else if (state.level === 1) {
      panel.innerHTML = `<div class="task-prompt"><span class="task-symbol">🦺</span><div><b>Tap all 4 safety checks</b><small>Every item must be checked before continuing.</small></div></div><div class="check-list safety-tiles">${api.SAFETY_ITEMS.map((item,index) => `<label class="safety-tile"><input type="checkbox" name="safety" value="${esc(item)}"><span class="safety-symbol">${["🥽","😷","🎧","🧹"][index]}</span><span><b>${esc(item[0].toUpperCase()+item.slice(1))}</b><small>Tap to confirm</small></span></label>`).join("")}</div><p class="hint">Simulation only. Follow your workshop supervisor's real safety rules.</p>`;
    } else if (state.level === 2) {
      panel.innerHTML = `<div class="task-prompt"><span class="task-symbol">📏</span><div><b>Copy the measurements</b><small>Choose a part, then enter its three numbers in millimetres.</small></div></div>
        <div class="cutlist visual-cutlist"><h3>Chair parts guide</h3>${api.COMPONENTS.map(c=>`<div class="dimension-card"><span class="part-icon">${({legs:"▥",seat:"▰",back:"Ⅱ",cross:"╳"})[c.id]}</span><div><b>${esc(c.name)}</b><small>${c.quantity} needed</small></div><strong>${c.length} <small>×</small> ${c.width} <small>×</small> ${c.thickness} <small>mm</small></strong></div>`).join("")}</div>
        <div class="field-row measurement-fields"><label>Part<select id="measure-component">${api.COMPONENTS.map(c=>`<option value="${c.id}">${esc(c.name)} · Qty ${c.quantity}</option>`).join("")}</select></label><label>Length<input id="measure-length" inputmode="decimal" placeholder="450 mm"></label><label>Width<input id="measure-width" inputmode="decimal" placeholder="45 mm"></label><label>Thickness<input id="measure-thickness" inputmode="decimal" placeholder="45 mm"></label></div>
        <button class="small-button" id="check-measurement" type="button">✓ Check this part</button><p class="hint" id="measured-status">${state.measured.length} of 4 parts checked.</p>`;
    } else if (state.level === 3) {
      panel.innerHTML = `<div class="task-prompt"><span class="task-symbol">🪚</span><div><b>Prepare each chair part</b><small>Choose a part marked Ready. Complete all four.</small></div></div><div class="component-grid visual-components">${api.COMPONENTS.map(c=>`<button class="component-choice ${state.cut.includes(c.id)?"selected":""}" data-cut="${c.id}" type="button" ${state.cut.includes(c.id)?"disabled":""}><span class="part-icon">${({legs:"▥",seat:"▰",back:"Ⅱ",cross:"╳"})[c.id]}</span><b>${esc(c.name)}</b><span>${c.length} × ${c.width} × ${c.thickness} mm · Qty ${c.quantity}</span><small>${state.cut.includes(c.id)?"✓ Prepared":state.measured.includes(c.id)?"● Ready - tap to prepare":"🔒 Measure first"}</small></button>`).join("")}</div><p class="hint">${state.cut.length} of 4 parts prepared.</p>`;
    } else if (state.level === 4) {
      const nextId = api.ASSEMBLY_ORDER[state.assembled.length];
      const nextComponent = api.COMPONENTS.find((item) => item.id === nextId);
      const currentStep = state.assembled.length + 1;
      panel.innerHTML = nextComponent ? `
        <section class="assembly-focus" aria-live="polite">
          <p class="assembly-step">ASSEMBLY STEP ${currentStep} OF ${api.ASSEMBLY_ORDER.length}</p>
          <h3>${currentStep === 1 ? "Start with the chair legs" : "Next, add the " + esc(nextComponent.name.toLowerCase())}</h3>
          <p>${currentStep === 1 ? "Add all four legs together." : "Add this group to the chair."}</p>
          <div class="assembly-count">${state.assembled.length} of ${api.ASSEMBLY_ORDER.length} component groups added</div>
          <button class="assembly-action" data-assembly="${nextId}" type="button">Add ${nextComponent.quantity} ${esc(nextComponent.name.toLowerCase())}</button>
        </section>
        <details class="assembly-details"><summary>View the full assembly order</summary><div class="sequence">${api.ASSEMBLY_ORDER.map((id,i)=>`<div class="sequence-row ${state.assembled.includes(id)?"done":""}"><span>${i+1}</span><b>${esc(componentLabel(id))}</b><small>${state.assembled.includes(id)?"Added":i===state.assembled.length?"Current step":"Up next"}</small></div>`).join("")}</div></details>` : `<p class="hint">All four component groups have been added.</p>`;
    } else {
      panel.innerHTML = `<div class="task-prompt"><span class="task-symbol">✨</span><div><b>Finish your chair</b><small>Complete each step, then check the finished chair.</small></div></div>
        <section class="finish-step"><h3>1. Smooth the surface</h3><label class="single-check"><input id="sanding-done" type="checkbox"> <b>✓ Sanding is complete</b></label></section>
        <section class="finish-step"><h3>2. Choose a finish</h3><div class="finish-options"><label class="finish-option"><input type="radio" name="finish-choice" value="Water-based clear coat"><span class="finish-swatch clear-swatch">✧</span><b>Clear coat</b><small>Water-based</small></label><label class="finish-option"><input type="radio" name="finish-choice" value="Natural oil finish"><span class="finish-swatch oil-swatch">◉</span><b>Natural oil</b><small>Warm wood tone</small></label></div><select id="finish-type" class="visually-hidden" aria-label="Selected sample finish"><option value="">Choose a finish</option><option>Water-based clear coat</option><option>Natural oil finish</option></select></section>
        <section class="finish-step"><h3>3. Final check</h3><div class="check-list compact">${[["components","All parts are present"],["assembly","Parts are assembled in order"],["surface","Surface is prepared"],["finish","Finish is selected"]].map(([id,label])=>`<label><input type="checkbox" name="inspection" value="${id}"><span><b>${label}</b></span></label>`).join("")}</div></section>`;
    }
    panel.querySelectorAll("[data-cut]").forEach(button=>button.addEventListener("click",()=>prepareCut(button.dataset.cut)));
    panel.querySelectorAll("[data-assembly]").forEach(button=>button.addEventListener("click",()=>placeComponent(button.dataset.assembly)));
    panel.querySelectorAll('input[name="finish-choice"]').forEach(input => input.addEventListener("change", () => { $("finish-type").value = input.value; }));
    const check = $("check-measurement");
    if (check) check.addEventListener("click", checkMeasurement);
  }
  function checkMeasurement() {
    const result = api.validateMeasurement($("measure-component").value,$("measure-length").value,$("measure-width").value,$("measure-thickness").value);
    if (!result.valid) return feedback(result.message,false);
    const id = $("measure-component").value;
    const stockLength = id === "seat" ? 1200 : 2400;
    const stockCheck = measurement.checkCutFitsStock($("measure-length").value, stockLength);
    if (stockCheck.status !== "PASS") return feedback(stockCheck.message,false);
    if (!state.measured.includes(id)) state.measured.push(id);
    $("measured-status").textContent = state.measured.length + " of 4 component groups measured.";
    feedback(result.message,true);
    if (state.measured.length === 4) feedback("All four component groups match the WC-001 cut list. You can complete this level.",true);
  }
  function prepareCut(id) {
    const result = api.validateCut(id,state.measured);
    if (!result.valid) return feedback(result.message,false);
    if (!state.cut.includes(id)) state.cut.push(id);
    renderContent();
    feedback(componentLabel(id)+" marked Prepared in the guided cutting activity.",true);
  }
  function placeComponent(id) {
    const result = api.validateAssembly(id,state.assembled);
    if (!result.valid) return feedback(result.message,false);
    state.assembled.push(id);
    renderContent();
    $("complete-level").hidden = state.assembled.length !== api.ASSEMBLY_ORDER.length;
    feedback(result.message,true);
  }
  function canComplete() {
    if (state.level===0) return api.validateStockSelection($("board-stock")?.value,$("panel-stock")?.value,api.STOCK);
    if (state.level===1) {
      const checks={};document.querySelectorAll('input[name="safety"]').forEach(input=>checks[input.value]=input.checked);
      return api.validateSafetyChecks(checks);
    }
    if (state.level===2) return state.measured.length===4?{valid:true,message:"All component dimensions match the cut list."}:{valid:false,message:"Measure all four component groups before continuing. "+state.measured.length+" of 4 completed."};
    if (state.level===3) return state.cut.length===4?{valid:true,message:"All four component groups are prepared."}:{valid:false,message:"Prepare all four measured component groups. "+state.cut.length+" of 4 completed."};
    if (state.level===4) return state.assembled.length===4?{valid:true,message:"All component groups are assembled in sequence."}:{valid:false,message:"Complete the assembly sequence. "+state.assembled.length+" of 4 placements completed."};
    const inspection={};document.querySelectorAll('input[name="inspection"]').forEach(input=>inspection[input.value]=input.checked);
    return api.validateFinish($("sanding-done")?.checked,$("finish-type")?.value,inspection);
  }
  $("complete-level").addEventListener("click",()=>{
    const result=canComplete();
    if (!result.valid) return feedback(result.message,false);
    if (!state.completed.includes(state.level)) state.completed.push(state.level);
    state.unlocked=Math.max(state.unlocked,Math.min(5,state.level+1));
    feedback(result.message,true);
    $("complete-level").hidden=true;
    $("next-level").hidden=state.level===5;
    updateProgress();
    if(state.level===5){$("next-level").hidden=true;$("level-title").textContent="WC-001 learning job complete";$("level-description").textContent="You completed all six learning levels. Review the result below.";$("level-content").innerHTML='<div class="completion"><strong>6 / 6 LEVELS COMPLETE</strong><p>Order reviewed · Stock confirmed · Safety checked · Four component groups measured and prepared · Assembly sequence completed · Finish and inspection passed.</p><p>Remember: these are fictional sample dimensions and simplified learning activities, not production instructions.</p></div>';}
  });
  $("next-level").addEventListener("click",()=>showLevel(Math.min(5,state.level+1)));
  document.querySelectorAll(".level-tab").forEach(tab=>tab.addEventListener("click",()=>showLevel(Number(tab.dataset.level))));
  showLevel(0);
})();