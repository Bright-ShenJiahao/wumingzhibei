// 主界面曲（12/11 用户：照搬三国终章的开场音乐）：首页、整军备战、校场准备页放录音曲「atlas china」，
// 合成的《灯下》（js/menu_music.js）停用；出征后 bgm.js 照旧接管战斗音乐。
// 加载幕（index.src.html 的 bootDone）会读 BGM_TITLE：浏览器允许自动放声就直接揭幕，不允许就提示「点击任意处开始」，点的那一下开始放。
(() => {
  if (typeof ASSETS === 'undefined' || !ASSETS.bgmTitle) return;
  window.MENU_MUSIC = null;   // 关掉合成乐（bgm.js 在首页状态下看到 BGM_TITLE 就只静音）
  const LV = .55;
  const a = new Audio(); a.src = ASSETS.bgmTitle; a.loop = true; a.preload = 'auto'; a.volume = 0;
  let started = false;
  const want = () => { try { return !!(window.TITLE && TITLE.mode && ['title', 'chapter', 'intro'].includes(TITLE.mode())); } catch (e) { return false; } };
  const muted = () => !!(window.SFX && SFX.isMuted && SFX.isMuted());
  function tick() {
    const on = want() && !muted() && !document.hidden;
    const duck = document.getElementById('pauseScreen') && !document.getElementById('pauseScreen').hidden ? .35 : 1;
    const target = on ? LV * duck : 0;
    a.volume = Math.max(0, Math.min(1, a.volume + Math.sign(target - a.volume) * Math.min(Math.abs(target - a.volume), .04)));   // 约 1.3 秒淡入淡出
    if (on && a.paused) a.play().catch(() => {});
    if (!on && a.volume === 0 && !a.paused) a.pause();
  }
  const run = () => { if (!started) { started = true; setInterval(tick, 50); } tick(); };
  // 手机上必须在手势回调里同步 play() 才算数：每次点击/按键都补一次
  const kick = () => { run(); if (want() && !muted() && a.paused) a.play().catch(() => {}); };
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, kick, { capture: true, passive: true }));
  const T = window.BGM_TITLE = { audio: a, auto: false, start: kick };
  a.play().then(() => { T.auto = true; run(); }).catch(() => {});
  document.addEventListener('visibilitychange', () => { if (document.hidden) a.pause(); else if (want()) a.play().catch(() => {}); });
})();
