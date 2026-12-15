/* SKDG v1.3.101 — print-only state bridge. No calculation logic changes. */
(() => {
  'use strict';
  const BODY_SELECTOR = 'body[data-page="ctu-securing-calculator"]';
  const body = () => document.querySelector(BODY_SELECTOR);
  const checked = id => Boolean(document.getElementById(id)?.checked);
  function canPrintResult(){
    const result=window.SKCTULatestResult;
    const mass=Number(document.getElementById('mass')?.value);
    return Boolean(result&&Number.isFinite(mass)&&mass>0&&Number(result.inputs?.mass)===mass&&
      !window.SKCTUProgressState?.dirtyAfterCalculation&&document.querySelector('#metrics .metric'));
  }
  function syncPrintState(){
    const b = body();
    if(!b) return;
    const ready=canPrintResult();
    b.classList.toggle('ctu-print-result-stale', !ready);
    const print=document.getElementById('ctuPrintResult');
    if(print){print.disabled=!ready;print.title=ready?'':'入力条件を確認してから再算出してください。'}
    b.classList.toggle('ctu-print-support-off', !checked('quickUseSupport'));
    b.classList.toggle('ctu-print-tensile-off', !checked('quickUseTensile'));
    const overall = document.getElementById('overall');
    const text = (overall?.textContent || '').trim();
    const sufficient = Boolean(overall && (overall.classList.contains('ok') || text.startsWith('参考上十分')));
    b.classList.toggle('ctu-print-result-sufficient', sufficient);
  }
  window.addEventListener('beforeprint', syncPrintState);
  document.addEventListener('DOMContentLoaded', () => {
    syncPrintState();
    document.getElementById('ctuPrintResult')?.addEventListener('click',()=>{syncPrintState();if(canPrintResult())window.print()});
    const refresh=()=>setTimeout(syncPrintState,0);
    document.addEventListener('input',refresh);
    document.addEventListener('change',refresh);
    ['sk:ctu-calculated','sk:ctu-restored','sk:ctu-case-applied','sk:ctu-excel-imported','sk:ctu-excel-cleared'].forEach(e=>window.addEventListener(e,refresh));
    ['quickUseSupport','quickUseTensile'].forEach(id => document.getElementById(id)?.addEventListener('change', syncPrintState));
    document.getElementById('quickCalcBtn')?.addEventListener('click', () => setTimeout(syncPrintState, 0));
  });
  window.SKDG_CTU_PRINT_SYNC_V13101 = syncPrintState;
})();
