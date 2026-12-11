#!/usr/bin/env python3
"""B站玩具包打包（不改仓库、不改正式站）。
用法：先 python3 tools/build.py，再 python3 tools/bili_pack.py [输出目录，默认 ../bili_out]
做的事：
 1 index.html 拆成小壳 + inl/s1.js s2.js c3.css
 2 英雄榜 / 成绩上传 / 云存档 改接 B站 Toy SDK（tools/bili_patches.json）
 3 关掉离线缓存(service worker)和自动更新检查；隐藏云存档口令按钮
 4 B站 App 内自动横屏 + 沉浸全屏
 5 语音保留（pack/voice 全部带上）
 6 打包完量体积（B站限 50MB）
"""
import re, json, sys, shutil, os, zipfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, '..', 'bili_out'))
h = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
scripts = list(re.finditer(r'<script>(.*?)</script>', h, re.S))
styles = list(re.finditer(r'<style>(.*?)</style>', h, re.S))
s1m = next(m for m in scripts if m.group(1).lstrip().startswith('const ASSETS'))
s2m = max(scripts, key=lambda m: len(m.group(1)))
cssm = max(styles, key=lambda m: len(m.group(1)))
s2 = s2m.group(1)
for p in json.load(open(os.path.join(ROOT, 'tools', 'bili_patches.json'), encoding='utf8')):
    if s2.count(p['old']) != 1:
        sys.exit('补丁对不上（源码变了）：' + p['old'][:60])
    s2 = s2.replace(p['old'], p['new'])
SDK = ("<script>/* B站玩具：Toy SDK */window.BILI=(function(){let P=null;return{toy(){if(window.toy)return Promise.resolve(window.toy);if(!P)P=new Promise((ok,no)=>{const s=document.createElement('script');s.src='//s1.hdslb.com/bfs/seed/toy/app/sdk/toy-sdk.js';s.onload=()=>window.toy?ok(window.toy):no(new Error('B站接口没加载'));s.onerror=()=>{P=null;no(new Error('B站接口没加载'));};document.head.append(s);});return P;}};})();</script>\n"
       "<script>/* B站包没有后端：/api/ 请求直接失败（游戏里都有 catch） */(function(){const f=window.fetch;window.fetch=function(u,o){return typeof u==='string'&&/^\\/api\\//.test(u)?Promise.reject(new Error('B站包无后端')):f.apply(this,arguments);};})();</script>\n"
       "<style>#cloudPin{display:none!important}/* 右上角留给 B站 的「分享|关闭」胶囊（约 100×40）：所有界面的按钮都让开 */#tPrepHeader{padding-right:96px!important}#tPrepTarget button,#tPrepTarget .shopEntry{padding:3px 7px!important;font-size:12px!important}#tPrepTarget{white-space:nowrap}#tPrepSync{display:none!important}#tPrepTarget{margin-left:12px}@media(max-width:1000px){#tPrepSync{display:none!important}#tPrepTarget button,#tPrepTarget .shopEntry{padding:2px 5px!important;font-size:11px!important}#tPrepHeader h2{font-size:15px!important}}#shopPanel .shopHead{padding-right:104px!important}#meridianPanel .mx,#masteryPanel .mx,#tipBag .tx{margin-right:92px!important}</style>\n"
       "<script>/* B站昵称自动当玩家名：第一次点屏幕时读取（平台要用户手势并弹确认框）；读不到就保留手动输入 */(function(){let done=false;function fill(n){let t=0;const iv=setInterval(()=>{const el=document.querySelector('#tName');if(el){el.value=String(n).slice(0,8);el.readOnly=true;el.style.opacity='.7';el.title='已用B站昵称';clearInterval(iv);}else if(++t>60)clearInterval(iv);},200);}function go(){if(done)return;done=true;BILI.toy().then(t=>t.getUserProfile()).then(p=>{if(p&&p.nickname)fill(p.nickname);}).catch(()=>{done=false;});}['pointerdown','touchstart','click'].forEach(e=>document.addEventListener(e,go,{once:false,passive:true}));})();</script>\n"
       "<script>/* B站 App：自动切横屏 + 沉浸全屏。有的手机开场调用不生效（玩家反馈一直停在「请横过来」），所以：开场试一次、第一次点屏幕再试、竖屏提示上加一个「点这里切换横屏」按钮 */(function(){var go=function(){BILI.toy().then(function(t){try{return t.setContainerMode({orientation:'landscape',immersive:true});}catch(e){}}).catch(function(){});};go();setTimeout(go,1200);var once=function(){go();removeEventListener('pointerdown',once,true);};addEventListener('pointerdown',once,true);addEventListener('DOMContentLoaded',function(){var r=document.getElementById('rot');if(!r)return;var sm=r.querySelector('small');if(sm)sm.textContent='B站里请点下面的按钮切换横屏';var b=document.createElement('button');b.type='button';b.textContent='点这里切换横屏';b.style.cssText='margin-top:18px;padding:12px 26px;border-radius:10px;border:2px solid #c9971f;background:#c9971f;color:#1a1208;font:800 17px sans-serif';b.addEventListener('click',go);r.appendChild(b);});})();</script>\n")
# 外壳：从后往前替换，位置不乱
rep = sorted([(s2m, '<script src="inl/s2.js"></script>'), (s1m, SDK + '<script src="inl/s1.js"></script>'), (cssm, None)], key=lambda x: -x[0].start())
for m, new in rep:
    if new is None:
        h = h[:m.start()] + '<link rel="stylesheet" href="inl/c3.css">' + h[m.end():]
    else:
        h = h[:m.start()] + new + h[m.end():]
# 路径：B站玩具挂在 /toy/<slug>/ 下，不能用 / 开头的绝对路径
h = h.replace('<link rel="manifest" href="/manifest.webmanifest">', '')
h = h.replace('href="/assets/', 'href="assets/')
# 关 service worker（含「自动更新检查」）
h2 = re.sub(r"if\(location\.protocol==='https:'&&!/\[\?&\]debug.*?serviceWorker' in navigator\)\{.*?\}\n", "/* B站包：不注册 service worker */\n", h, count=1, flags=re.S)
h = h2
h = re.sub(r"\(function\(\)\{\nvar BUILD=.*?\}\)\(\);\n", "", h, count=1, flags=re.S)
if os.path.isdir(OUT): shutil.rmtree(OUT)
os.makedirs(os.path.join(OUT, 'inl'))
open(os.path.join(OUT, 'index.html'), 'w', encoding='utf8').write(h)
open(os.path.join(OUT, 'inl', 's1.js'), 'w', encoding='utf8').write(s1m.group(1))
open(os.path.join(OUT, 'inl', 's2.js'), 'w', encoding='utf8').write(s2)
open(os.path.join(OUT, 'inl', 'c3.css'), 'w', encoding='utf8').write(cssm.group(1))
for d in ['pack', 'assets', 'data']:
    shutil.copytree(os.path.join(ROOT, d), os.path.join(OUT, d))
for f in ['manifest.webmanifest', 'version.json']:
    shutil.copy(os.path.join(ROOT, f), OUT)
# 只保留 index.html 里引用到的 art（旧包有 art/sprites art/props），这里按需复制
for d in ['art/sprites', 'art/props']:
    if os.path.isdir(os.path.join(ROOT, d)): shutil.copytree(os.path.join(ROOT, d), os.path.join(OUT, d))
shutil.rmtree(os.path.join(OUT, 'pack', '.cache.json'), ignore_errors=True)
zp = OUT + '.zip'
with zipfile.ZipFile(zp, 'w', zipfile.ZIP_DEFLATED) as z:
    for dp, _, fs in os.walk(OUT):
        for f in fs: z.write(os.path.join(dp, f), os.path.relpath(os.path.join(dp, f), OUT))
tot = sum(os.path.getsize(os.path.join(dp, f)) for dp, _, fs in os.walk(OUT) for f in fs)
print('目录 %.1f MB · zip %.1f MB（B站限 50MB）· index.html %d 字节 · 语音 %d 条' % (tot/1e6, os.path.getsize(zp)/1e6, len(h.encode()), len(os.listdir(os.path.join(OUT, 'pack', 'voice')))))
