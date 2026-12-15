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