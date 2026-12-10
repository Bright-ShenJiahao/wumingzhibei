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
  #tChapter #tChapterPick .tChapterCard,#tChapter #tTrainingCard{height:52px!important;min-height:0!important;padding:5px 7px!important;margin:0 0 5px!important;font-size:12px!important;overflow:hidden!important;box-sizing:border-box!important;display:flex!important;flex-direction:column!important;justify-content:center!important}
  #tChapter #tTrainingCard{flex-direction:row!important;align-items:center!important;gap:5px}
  #tChapter #tTrainingCard img{width:22px!important;height:auto!important;flex:none}
  #tChapter #tTrainingCard .tTrainingCopy{min-width:0;overflow:hidden;display:flex;flex-direction:column}
  #tChapter #tChapterPick .tChapterCard strong,#tChapter #tTrainingCard strong{font-size:12.5px!important;white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis}
  /* 说明只占一行；长了就自动横向滚动（用户定：卡片等高，文字滚动） */
  #tChapter #tChapterPick .tChapterCard small,#tChapter #tTrainingCard small{display:block!important;font-size:10px!important;line-height:1.3!important;margin:3px 0 0!important;white-space:nowrap!important;overflow:hidden!important;-webkit-line-clamp:unset!important}
  #tChapter .ppMq{display:inline-block;padding-right:24px;animation:ppMq var(--mqT,8s) linear infinite}
  @keyframes ppMq{0%,15%{transform:translateX(0)}85%,100%{transform:translateX(var(--mqD,-50%))}}
  #tChapter #tChapterPickBack{min-height:30px!important;padding:3px!important;font-size:13px!important}
  /* 右侧：表格布局。武器背包在中间、最大 */
  #tChapter #tChapterPanel{flex:1!important;min-width:0!important;display:flex!important;flex-direction:column!important;padding:6px 8px 6px!important;box-sizing:border-box}
  #tChapter #tPrepScroll{flex:1!important;min-height:0!important;overflow:hidden!important;display:grid!important;position:relative;
    grid-template-columns:184px minmax(0,1fr);grid-template-rows:auto auto auto minmax(0,1fr) auto;row-gap:3px!important;
    grid-template-areas:"head head" "prev bagt" "slots bag" "side bag" "side tools";gap:4px 8px;padding:0!important}
  /* 武器栏外框：画在第 2 列第 2~5 行 */
  #tChapter #tPrepScroll::before{content:"";grid-column:2;grid-row:2/6;border:1px solid rgba(190,148,86,.55);border-radius:9px;background:rgba(0,0,0,.2);box-shadow:inset 0 0 0 1px rgba(0,0,0,.35);z-index:0;margin:-2px 0}
  #tChapter #tPrepBagTitle,#tChapter #tPrepBag,#tChapter #aTools{position:relative;z-index:1;margin-left:7px!important;margin-right:7px!important}
  #tChapter #tPrepBagTitle{margin-top:4px!important}
  #tChapter #tPrepHeader{grid-area:head;min-height:0!important;padding-bottom:2px!important}
  #tChapter #tPrepHeader h2{font-size:16px!important}
  #tChapter #tPrepMain{display:contents!important}
  #tChapter #tPrepSlotsLeft{grid-area:slots;display:flex!important;flex-direction:column!important;gap:3px!important;width:auto!important;min-width:0!important;align-self:start}
  #tChapter #tPrepSlotsLeft .tPrepSlot{min-height:0!important;height:auto!important;padding:1px 5px!important;display:grid!important;grid-template-columns:30px 1fr;grid-template-rows:auto auto;column-gap:5px;align-items:center}
  #tChapter #tPrepSlotsLeft .tPrepIcon{grid-row:1/3;width:24px!important;height:24px!important}#tChapter #tPrepSlotsLeft .tPrepIcon img{max-width:22px!important;max-height:22px!important}
  #tChapter #tPrepSlotsLeft .tPrepName{font-size:11px!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:static!important}
  #tChapter #tPrepSlotsLeft .aSlotActions{position:static!important;display:flex!important;flex-direction:row!important;gap:4px!important;margin:0!important}
  #tChapter #tPrepSlotsLeft .aSlotActions button{min-height:21px!important;height:21px!important;padding:0 7px!important;font-size:11px!important;width:auto!important}
  #tChapter #tPrepPreview{grid-area:prev;width:auto!important;height:64px!important;display:flex!important;align-items:center!important;justify-content:center!important;position:relative!important;min-height:0!important;padding:0!important;overflow:hidden}
  #tChapter #tPrepPreview canvas{position:absolute!important;left:50%!important;top:auto!important;bottom:-30%!important;transform:translateX(-50%)!important;flex:none!important;max-height:none!important;min-height:0!important;height:190%!important;width:auto!important;aspect-ratio:1/1;max-width:none!important}   /* 预览画布是很宽的横条：按高度铺满、左右裁掉，人物才会变大 */
  #tChapter #tPrepPreview small{display:none!important}   /* 用户定：人物下面的「点击预览攻击」删掉 */
  #tChapter #tPrepSlotsRight{grid-area:side;display:flex!important;flex-direction:column!important;gap:3px!important;width:auto!important;min-width:0!important;align-self:start}
  #tChapter #tPrepSlotsRight .outfitSlot{min-height:0!important;height:21px!important;padding:2px 8px!important;display:flex!important;align-items:center}
  #tChapter #tPrepSlotsRight .outfitCopy{display:flex!important;flex-direction:row!important;align-items:baseline;gap:8px}
  #tChapter #tPrepSlotsRight .outfitCopy{font-size:13px!important;line-height:1!important}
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
  // 章节卡说明太长时横向滚动：每秒检查一次（卡片会被 title.js 重绘）
  setInterval(() => {
    if (!matchMedia('(orientation:landscape) and (max-height:540px)').matches) return;
    document.querySelectorAll('#tChapterPick .tChapterCard small,#tTrainingCard small').forEach(sm => {
      if (!sm.offsetWidth) return;
      let span = sm.querySelector('.ppMq');
      if (!span) { if (sm.scrollWidth <= sm.clientWidth + 1) return; span = document.createElement('span'); span.className = 'ppMq'; while (sm.firstChild) span.appendChild(sm.firstChild); sm.appendChild(span); }
      const d = span.scrollWidth - sm.clientWidth; span.style.setProperty('--mqD', (d > 0 ? -d : 0) + 'px'); span.style.setProperty('--mqT', Math.max(5, d / 18 + 3) + 's');
    });
  }, 1000);
  const st = document.createElement('style'); st.id = 'prepPhoneStyle'; st.textContent = css;
  // 放到最后，压过 title.js 里同名规则
  const put = () => { document.head.appendChild(st); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', put); else put();
  // title.js 可能之后才插入自己的样式：每次打开整备都把这段挪到最后
  new MutationObserver(() => { if (document.head.lastElementChild !== st) document.head.appendChild(st); }).observe(document.head, { childList: true });
})();
