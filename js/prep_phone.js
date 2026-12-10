// 手机横屏（矮屏）专用的整军备战布局。用户定：武器背包要占最大块；关卡选择仍在左边一列，只收窄。
// 电脑和高屏不受影响（只在 max-height:540px 的横屏下生效）。
(function () {
  const css = `
@media (orientation:landscape) and (max-height:540px){
  #tChapter #tChapterShell{width:calc(100vw - 8px)!important;min-width:0!important;height:calc(100dvh - 8px)!important;max-height:calc(100dvh - 8px)!important;min-height:0!important;grid-template-columns:138px minmax(0,1fr)!important}
  #tChapter #tPrepSync{display:none!important}   /* 云存档自动同步；手机上顶栏放不下这行小字和刷新钮 */
  /* 左列：关卡选择收窄 */
  #tChapter #tChapterPick{width:138px!important;min-width:138px!important;flex:none!important;padding:6px 6px!important;box-sizing:border-box}
  #tChapter #tChapterPick h2{font-size:15px!important;margin:0 0 2px!important}
  #tChapter #tChapterNote{font-size:10px!important;margin:0 0 4px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  #tChapter #tChapterPick .tChapterCard,#tChapter #tTrainingCard{min-height:0!important;padding:5px 7px!important;margin:0 0 5px!important;font-size:12px!important}
  #tChapter #tChapterPick .tChapterCard *,#tChapter #tTrainingCard *{font-size:inherit}
  #tChapter #tChapterPick .tChapterCard p,#tChapter #tChapterPick .tChapterCard small,#tChapter #tTrainingCard small{font-size:9.5px!important;line-height:1.25!important;margin:2px 0 0!important;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  #tChapter #tChapterPickBack{min-height:30px!important;padding:3px!important;font-size:13px!important}
  /* 右侧：表格布局。武器背包在中间、最大 */
  #tChapter #tChapterPanel{flex:1!important;min-width:0!important;display:flex!important;flex-direction:column!important;padding:6px 8px 6px!important;box-sizing:border-box}
  #tChapter #tPrepScroll{flex:1!important;min-height:0!important;overflow:hidden!important;display:grid!important;
    grid-template-columns:168px minmax(0,1fr) 118px;grid-template-rows:auto auto minmax(0,1fr) auto;
    grid-template-areas:"head head head" "slots bagt prev" "slots bag side" "slots tools side";gap:4px 8px;padding:0!important}
  #tChapter #tPrepHeader{grid-area:head;min-height:0!important;padding-bottom:2px!important}
  #tChapter #tPrepHeader h2{font-size:16px!important}
  #tChapter #tPrepMain{display:contents!important}
  #tChapter #tPrepSlotsLeft{grid-area:slots;display:flex!important;flex-direction:column!important;gap:5px!important;width:auto!important;min-width:0!important;align-self:start}
  #tChapter #tPrepSlotsLeft .tPrepSlot{min-height:0!important;height:auto!important;padding:4px 5px!important;display:grid!important;grid-template-columns:30px 1fr;grid-template-rows:auto auto;column-gap:5px;align-items:center}
  #tChapter #tPrepSlotsLeft .tPrepIcon{grid-row:1/3;width:30px!important;height:30px!important}
  #tChapter #tPrepSlotsLeft .tPrepName{font-size:11px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:static!important}
  #tChapter #tPrepSlotsLeft .aSlotActions{position:static!important;display:flex!important;flex-direction:row!important;gap:4px!important;margin:0!important}
  #tChapter #tPrepSlotsLeft .aSlotActions button{min-height:24px!important;height:24px!important;padding:0 7px!important;font-size:11px!important;width:auto!important}
  #tChapter #tPrepPreview{grid-area:prev;width:auto!important;height:64px!important;min-height:0!important;padding:0!important;overflow:hidden}
  #tChapter #tPrepPreview *{max-height:60px}
  #tChapter #tPrepSlotsRight{grid-area:side;display:flex!important;flex-direction:column!important;gap:5px!important;width:auto!important;min-width:0!important;align-self:start}
  #tChapter #tPrepSlotsRight .outfitSlot{min-height:0!important;height:36px!important;padding:3px 8px!important}
  #tChapter #tPrepSlotsRight .outfitCopy{font-size:14px!important;line-height:1.05!important}
  #tChapter #tPrepSlotsRight .outfitName{font-size:9px!important}
  #tChapter #tPrepBagTitle{grid-area:bagt;min-height:0!important;margin:0!important;display:flex!important;flex-wrap:wrap!important;align-items:center;gap:3px 6px!important}
  #tChapter #tPrepBagTitle .aTabs,#tChapter #tPrepBagTitle .aFilters{display:flex!important;flex-wrap:nowrap!important;gap:3px!important;margin:0!important}
  #tChapter #tPrepBagTitle button{min-height:24px!important;height:24px!important;padding:0 7px!important;font-size:11px!important;white-space:nowrap!important;width:auto!important;min-width:0!important;border-radius:12px!important}
  #tChapter #tPrepBag{grid-area:bag;min-height:0!important;max-height:none!important;height:auto!important;overflow-y:auto!important;overscroll-behavior:contain;align-content:start}
  #tChapter #aTools{grid-area:tools;font-size:11px!important;margin:0!important;max-height:22px;overflow:hidden}
  #tChapter #aTools[open],#tChapter #aTools details[open]{max-height:none}
  #tChapter #tPrepFooter{flex:none!important;min-height:0!important;padding-top:5px!important;margin-top:4px!important}
  #tChapter #tPrepGo{min-height:40px!important;font-size:17px!important}
  #tChapter #xPrep{grid-column:1/-1}
}`;
  const st = document.createElement('style'); st.id = 'prepPhoneStyle'; st.textContent = css;
  // 放到最后，压过 title.js 里同名规则
  const put = () => { document.head.appendChild(st); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
  // title.js 可能之后才插入自己的样式：每次打开整备都把这段挪到最后
  new MutationObserver(() => { if (document.head.lastElementChild !== st) document.head.appendChild(st); }).observe(document.head, { childList: true });
})();
