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
    $("level-description").textContent = levelMeta[index][2];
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
        <div class="order-summary"><div><small>ORDER ID</small><strong>WC-001</strong></div><div><small>PRODUCT</small><strong>Wooden chair</strong></div><div><small>QUANTITY</small><strong>1 chair</strong></div><div><small>MATERIAL</small><strong>Pine</strong></div></div>
        <h3>Sample stock records</h3><div class="stock-table"><div class="stock-row stock-head"><span>Stock ID</span><span>Description</span><span>Available</span></div>${api.STOCK.map(s => `<div class="stock-row"><b>${esc(s.id)}</b><span>${esc(s.description)}</span><span>${s.quantity} unit(s)</span></div>`).join("")}</div>
        <div class="field-row"><label>Choose Pine board<select id="board-stock"><option value="">Select board stock</option><option value="ST-P01">ST-P01 · Pine board · 4 boards</option></select></label><label>Choose Pine panel<select id="panel-stock"><option value="">Select panel stock</option><option value="ST-P02">ST-P02 · Pine panel · 1 panel</option></select></label></div>
        <p class="hint">The chair cut list uses Pine. The board and panel are separate stock records for the different component types.</p>`;
    } else if (state.level === 1) {
      panel.innerHTML = `<div class="safety-note"><strong>Simulated workshop safety briefing</strong><p>This is an educational checklist, not a real-world safety certification. Actual workshop procedures must be set by a qualified supervisor.</p></div><div class="check-list">${api.SAFETY_ITEMS.map(item => `<label><input type="checkbox" name="safety" value="${esc(item)}"><span><b>${esc(item[0].toUpperCase()+item.slice(1))}</b><small>Confirm this item before the simulated activity.</small></span></label>`).join("")}</div>`;
    } else if (state.level === 2) {
      panel.innerHTML = `<div class="cutlist"><h3>WC-001 component cut list</h3><div class="cut-row cut-head"><span>Component</span><span>Length</span><span>Width</span><span>Thick.</span><span>Qty</span></div>${api.COMPONENTS.map(c=>`<div class="cut-row"><b>${esc(c.name)}</b><span>${c.length}</span><span>${c.width}</span><span>${c.thickness}</span><span>${c.quantity}</span></div>`).join("")}</div>
        <div class="field-row"><label>Component<select id="measure-component">${api.COMPONENTS.map(c=>`<option value="${c.id}">${esc(c.name)} (${c.quantity} required)</option>`).join("")}</select></label><label>Length (mm)<input id="measure-length" inputmode="decimal" placeholder="e.g. 450"></label><label>Width (mm)<input id="measure-width" inputmode="decimal" placeholder="e.g. 45"></label><label>Thickness (mm)<input id="measure-thickness" inputmode="decimal" placeholder="e.g. 45"></label></div>
        <button class="small-button" id="check-measurement" type="button">Check measurements</button><p class="hint" id="measured-status">${state.measured.length} of 4 component groups measured.</p>`;
    } else if (state.level === 3) {
      panel.innerHTML = `<p class="hint">Only groups with accepted measurements can be prepared. The cutting action is a visual confirmation only; it does not simulate operating a saw.</p><div class="component-grid">${api.COMPONENTS.map(c=>`<button class="component-choice ${state.cut.includes(c.id)?"selected":""}" data-cut="${c.id}" type="button" ${state.cut.includes(c.id)?"disabled":""}><b>${esc(c.name)}</b><span>${c.length} × ${c.width} × ${c.thickness} mm · Qty ${c.quantity}</span><small>${state.cut.includes(c.id)?"Prepared":state.measured.includes(c.id)?"Ready to prepare":"Measurement required"}</small></button>`).join("")}</div><p class="hint">${state.cut.length} of 4 component groups prepared.</p>`;
    } else if (state.level === 4) {
      const nextId = api.ASSEMBLY_ORDER[state.assembled.length];
      const nextComponent = api.COMPONENTS.find((item) => item.id === nextId);
      const currentStep = state.assembled.length + 1;
      panel.innerHTML = nextComponent ? `
        <section class="assembly-focus" aria-live="polite">
          <p class="assembly-step">ASSEMBLY STEP ${currentStep} OF ${api.ASSEMBLY_ORDER.length}</p>
          <h3>${currentStep === 1 ? "Start with the chair legs" : "Next, add the " + esc(nextComponent.name.toLowerCase())}</h3>
          <p>${currentStep === 1
            ? "Add all four legs together."
            : "Add this group to the chair."}</p>
          <div class="assembly-count">${state.assembled.length} of ${api.ASSEMBLY_ORDER.length} component groups added</div>
          <button class="assembly-action" data-assembly="${nextId}" type="button">Add ${nextComponent.quantity} ${esc(nextComponent.name.toLowerCase())}</button>
        </section>
        <details class="assembly-details">
          <summary>View the full assembly order</summary>
          <div class="sequence">${api.ASSEMBLY_ORDER.map((id,i)=>`<div class="sequence-row ${state.assembled.includes(id)?"done":""}"><span>${i+1}</span><b>${esc(componentLabel(id))}</b><small>${state.assembled.includes(id)?"Added":i===state.assembled.length?"Current step":"Up next"}</small></div>`).join("")}</div>
        </details>` : `<p class="hint">All four component groups have been added.</p>`;
    } else {
      panel.innerHTML = `<div class="safety-note"><strong>Surface preparation</strong><p>In the full game, this stage would use a guided visual coverage activity. For this level prototype, confirm that the simulated sanding stage is complete before choosing a sample finish.</p></div><label class="single-check"><input id="sanding-done" type="checkbox"> Simulated sanding coverage is complete</label><div class="field-row"><label>Sample finish<select id="finish-type"><option value="">Choose a finish</option><option>Water-based clear coat</option><option>Natural oil finish</option></select></label></div><h3>Final inspection checklist</h3><div class="check-list compact">${[["components","All required component groups are present"],["assembly","Assembly sequence is complete"],["surface","Surface preparation is complete"],["finish","Selected finish is recorded"]].map(([id,label])=>`<label><input type="checkbox" name="inspection" value="${id}"><span><b>${label}</b></span></label>`).join("")}</div>`;
    }
    panel.querySelectorAll("[data-cut]").forEach(button=>button.addEventListener("click",()=>prepareCut(button.dataset.cut)));
    panel.querySelectorAll("[data-assembly]").forEach(button=>button.addEventListener("click",()=>placeComponent(button.dataset.assembly)));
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