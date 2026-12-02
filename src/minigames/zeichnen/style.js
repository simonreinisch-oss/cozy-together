const t=`
.zm-root { position:absolute; inset:0; overflow:hidden; background:#2a1420; font-family:"MGPoppins","Trebuchet MS",system-ui,sans-serif; color:#3b1d2b; user-select:none; }
.zm-stage { position:absolute; left:0; top:0; width:1600px; height:900px; transform-origin:0 0; overflow:hidden;
  background:
    radial-gradient(ellipse 60% 55% at 32% 48%, rgba(255,214,160,.38), transparent 70%),
    radial-gradient(ellipse 40% 60% at 85% 40%, rgba(255,180,200,.18), transparent 70%),
    repeating-linear-gradient(90deg, rgba(255,255,255,.035) 0 2px, transparent 2px 46px),
    linear-gradient(180deg, #7a2f4a 0%, #5e2238 62%, #3d1626 62.2%, #4a1b2e 100%); }
.zm-stage::after { content:''; position:absolute; left:0; right:0; top:62%; height:6px; background:linear-gradient(#c99a5b,#8a6236); box-shadow:0 2px 8px rgba(0,0,0,.4); }
.zm-top { position:absolute; left:40px; right:40px; top:22px; height:70px; display:flex; align-items:center; gap:24px; z-index:3; }
.zm-logo { font-family:"MGLora",Georgia,serif; font-style:italic; font-weight:700; font-size:44px; color:#ffe7ef; text-shadow:0 3px 0 #b03a68, 0 6px 18px rgba(0,0,0,.45); letter-spacing:.5px; white-space:nowrap; }
.zm-logo span { color:#ff8fbd; }
.zm-pips { display:flex; gap:10px; margin-left:16px; }
.zm-pip { width:118px; height:34px; border-radius:17px; display:grid; place-items:center; font-weight:700; font-size:16px; color:#ffd9e6; background:rgba(0,0,0,.22); border:2px solid rgba(255,220,235,.25); }
.zm-pip.on { background:#ffd36b; color:#5a2a10; border-color:#fff3c4; box-shadow:0 0 16px rgba(255,211,107,.6); }
.zm-pip.done { background:rgba(255,255,255,.12); color:#ffbfd5; }
.zm-players { margin-left:auto; display:flex; gap:12px; }
.zm-chip { display:flex; align-items:center; gap:10px; padding:6px 16px 6px 8px; border-radius:24px; background:#fff4f7; box-shadow:0 4px 0 rgba(0,0,0,.25); font-weight:700; font-size:18px; }
.zm-chip i { width:28px; height:28px; border-radius:50%; background:var(--c); border:3px solid #fff; box-shadow:0 0 0 2px var(--c); }
.zm-chip b { font-family:"MGAnton",Impact,sans-serif; font-weight:400; font-size:24px; color:#b03a68; margin-left:6px; }
.zm-chip.me { outline:3px solid #ffd36b; }

.zm-easel { position:absolute; left:70px; top:118px; width:960px; height:720px; padding:30px; border-radius:10px; z-index:2;
  background: linear-gradient(135deg,#a86f3c,#7b4a22 45%,#a0673a 55%,#6d3f1c); box-shadow: inset 0 0 0 4px #5b3315, inset 0 0 0 10px #c08a52, 0 24px 40px rgba(0,0,0,.45); }
.zm-paper { position:relative; width:900px; height:675px; margin:-7.5px 0 0; background:#fff; box-shadow: inset 0 0 0 1px #d8cfc4, 0 2px 8px rgba(0,0,0,.35); overflow:hidden; }
.zm-paper canvas { position:absolute; inset:0; width:100%; height:100%; display:block; touch-action:none; }
.zm-paper.off canvas { filter:saturate(.85); }
.zm-hint { position:absolute; left:0; right:0; bottom:16px; text-align:center; font-size:20px; color:#b6a6ae; pointer-events:none; transition:opacity .4s; }
.zm-big { position:absolute; inset:0; display:grid; place-items:center; pointer-events:none; z-index:4; }
.zm-big span { font-family:"MGAnton",Impact,sans-serif; font-size:220px; color:#ff6fa8; -webkit-text-stroke:8px #fff; paint-order:stroke; text-shadow:0 12px 0 #b03a68; animation: zm-pop .5s cubic-bezier(.2,1.6,.4,1); }
.zm-big span.small { font-size:110px; transform:rotate(-6deg); color:#e8343c; }
@keyframes zm-pop { from { transform:scale(2.2); opacity:0; } to { transform:scale(1); opacity:1; } }

.zm-side { position:absolute; left:1070px; top:118px; width:470px; bottom:60px; display:flex; flex-direction:column; gap:16px; z-index:2; }
.zm-card { background:#fff8ef; border-radius:18px; padding:16px 22px; box-shadow:0 6px 0 rgba(0,0,0,.25), 0 12px 30px rgba(0,0,0,.25); position:relative; }
.zm-theme { transform:rotate(-1.5deg); background:#fffbe0; }
.zm-theme::before { content:''; position:absolute; left:50%; top:-10px; width:90px; height:26px; margin-left:-45px; background:rgba(255,200,220,.75); transform:rotate(3deg); }
.zm-theme small { display:block; font-size:16px; letter-spacing:3px; color:#b03a68; font-weight:700; }
.zm-theme div { font-family:"MGLora",Georgia,serif; font-weight:700; font-style:italic; font-size:44px; line-height:1.05; color:#3b1d2b; margin-top:4px; }
.zm-row { display:flex; gap:16px; align-items:stretch; }
.zm-timer { width:150px; height:150px; flex:none; position:relative; display:grid; place-items:center; }
.zm-timer svg { position:absolute; inset:0; transform:rotate(-90deg); }
.zm-timer b { position:relative; z-index:1; font-family:"MGAnton",Impact,sans-serif; font-weight:400; font-size:64px; color:#fff; text-shadow:0 4px 0 #b03a68; }
.zm-timer.hurry b { color:#ffd36b; animation: zm-beat .5s infinite; }
@keyframes zm-beat { 50% { transform:scale(1.15); } }
.zm-spy { flex:1; padding:10px 12px; display:flex; flex-direction:column; gap:6px; }
.zm-spy .lbl { font-size:14px; font-weight:700; color:#7a4a5c; display:flex; align-items:center; gap:6px; }
.zm-spy .lbl i { width:10px; height:10px; border-radius:50%; background:#e8343c; animation: zm-rec 1s infinite; }
@keyframes zm-rec { 50% { opacity:.2; } }
.zm-spy .scr { flex:1; border-radius:8px; background:#222 center/cover no-repeat; image-rendering:pixelated; filter:blur(1.2px) contrast(1.1); position:relative; overflow:hidden; min-height:96px; }
.zm-spy .scr.nosig { background: repeating-linear-gradient(45deg,#2a2a2a 0 6px,#333 6px 12px); filter:none; }
.zm-spy .scr.nosig::before { content:'KEIN SIGNAL'; position:absolute; inset:0; display:grid; place-items:center; color:#9a9a9a; font:400 22px "MGAnton",Impact,sans-serif; letter-spacing:3px; }
.zm-spy .scr::after { content:''; position:absolute; inset:0; background:repeating-linear-gradient(0deg, rgba(0,0,0,.18) 0 2px, transparent 2px 4px); }
.zm-tools { display:flex; flex-direction:column; gap:12px; }
.zm-colors { display:grid; grid-template-columns:repeat(5, 1fr); gap:10px; }
.zm-col { height:52px; border-radius:46% 54% 50% 50% / 55% 45% 55% 45%; background:var(--c); cursor:pointer; border:3px solid rgba(0,0,0,.12); box-shadow: inset -4px -6px 0 rgba(0,0,0,.15), inset 4px 4px 0 rgba(255,255,255,.35); transition:transform .1s; }
.zm-col:hover { transform:scale(1.08) rotate(-4deg); }
.zm-col.on { border-color:#3b1d2b; transform:scale(1.12); box-shadow: 0 0 0 3px #fff, 0 0 0 6px #3b1d2b, inset -4px -6px 0 rgba(0,0,0,.15); }
.zm-btns { display:flex; gap:10px; }
.zm-btn { flex:1; height:54px; border-radius:14px; border:none; cursor:pointer; background:#f1e4ea; color:#3b1d2b; font:700 17px "MGPoppins",system-ui,sans-serif; box-shadow:0 4px 0 #c9a9b6; display:flex; align-items:center; justify-content:center; gap:6px; }
.zm-btn:active { transform:translateY(3px); box-shadow:0 1px 0 #c9a9b6; }
.zm-btn.on { background:#ff6fa8; color:#fff; box-shadow:0 4px 0 #b03a68; }
.zm-btn .dot { border-radius:50%; background:#3b1d2b; }
.zm-btn.on .dot { background:#fff; }
.zm-btn:disabled { opacity:.45; cursor:default; }
.zm-keys { font-size:13px; color:#8b6b78; text-align:center; }

.zm-cap { position:absolute; left:50%; bottom:26px; transform:translateX(-50%); max-width:1200px; min-width:520px; padding:14px 28px; border-radius:18px; z-index:9;
  background:rgba(30,10,22,.88); color:#fff; font-size:26px; line-height:1.3; text-align:center; box-shadow:0 10px 30px rgba(0,0,0,.4); opacity:0; transition:opacity .2s; pointer-events:none; }
.zm-cap.on { opacity:1; }
.zm-cap b { display:block; font-size:16px; letter-spacing:2px; text-transform:uppercase; color:var(--c,#ff8fbd); margin-bottom:2px; }

.zm-jury { position:absolute; inset:0; z-index:6; display:none; background: radial-gradient(ellipse at 50% 20%, rgba(255,230,180,.25), transparent 60%), linear-gradient(#3d1626, #1e0a14); }
.zm-jury.on { display:block; animation: zm-fade .35s; }
@keyframes zm-fade { from { opacity:0; } }
.zm-jury h2 { position:absolute; top:26px; left:0; right:0; margin:0; text-align:center; font-family:"MGLora",Georgia,serif; font-style:italic; font-size:52px; color:#ffe7b0; text-shadow:0 4px 0 #7a4a10; }
.zm-jury h2 small { display:block; font-family:"MGPoppins",sans-serif; font-style:normal; font-size:18px; letter-spacing:4px; color:#ffbfd5; }
.zm-judges { position:absolute; top:40px; right:60px; font-size:56px; letter-spacing:-8px; filter:drop-shadow(0 4px 0 rgba(0,0,0,.4)); }
.zm-judges.think { animation: zm-wobble .6s infinite; }
@keyframes zm-wobble { 50% { transform:rotate(4deg) translateY(-4px); } }
.zm-frames { position:absolute; left:80px; right:80px; top:140px; display:flex; justify-content:space-around; gap:60px; }
.zm-fr { width:540px; position:relative; }
.zm-gold { padding:22px; border-radius:6px; background: linear-gradient(135deg,#f9e08b,#b8862b 30%,#f6d77a 50%,#9b6a17 75%,#f2cf6c);
  box-shadow: inset 0 0 0 3px #7a5310, inset 0 0 0 9px #e9c25d, inset 0 0 0 12px #8d6418, 0 26px 40px rgba(0,0,0,.55); }
.zm-gold .pic { position:relative; width:496px; height:372px; background:#fff center/cover no-repeat; box-shadow: inset 0 0 0 2px rgba(0,0,0,.25); overflow:hidden; }
.zm-censor { position:absolute; left:-4%; right:-4%; top:34%; height:30%; transform:rotate(-4deg); display:grid; place-items:center; text-align:center;
  background: repeating-conic-gradient(#111 0 25%, #2b2b2b 0 50%) 0 0/22px 22px; color:#fff; font:400 30px/1.05 "MGAnton",Impact,sans-serif; letter-spacing:1px; box-shadow:0 0 0 4px #000; }
.zm-censor small { display:block; font-size:16px; color:#ffd36b; letter-spacing:3px; }
.zm-plate { margin:12px auto 0; width:300px; padding:8px 0; border-radius:6px; text-align:center; background:linear-gradient(#e7d3a5,#b99a5c); color:#3b2508; font:700 20px "MGLora",Georgia,serif; box-shadow:0 4px 0 #6d5320; }
.zm-score { position:absolute; right:-26px; top:-30px; width:140px; height:140px; border-radius:50%; display:grid; place-items:center; z-index:2;
  background: radial-gradient(circle at 35% 30%, #ff8fbd, #d63a78 70%); border:6px solid #fff; box-shadow:0 10px 0 #7a1d44, 0 16px 30px rgba(0,0,0,.4);
  color:#fff; font-family:"MGAnton",Impact,sans-serif; font-size:70px; line-height:1; transform:scale(0) rotate(-30deg); transition:transform .45s cubic-bezier(.2,1.7,.4,1); }
.zm-score span { margin-top:-14px; } .zm-score small { position:absolute; bottom:16px; font-size:18px; opacity:.85; }
.zm-score.on { transform:scale(1) rotate(8deg); }
.zm-roast { margin-top:12px; min-height:70px; font-family:"MGLora",Georgia,serif; font-style:italic; font-size:26px; line-height:1.3; color:#ffeef4; text-align:center; opacity:0; transform:translateY(10px); transition: all .4s; }
.zm-roast.on { opacity:1; transform:none; }
.zm-checks { display:flex; justify-content:center; gap:10px; margin-top:8px; opacity:0; transition:opacity .4s; }
.zm-checks.on { opacity:1; }
.zm-stamp { white-space:nowrap; padding:5px 10px; border:3px solid; border-radius:8px; font:700 16px "MGPoppins",sans-serif; transform:rotate(-3deg); background:rgba(0,0,0,.2); }
.zm-stamp.ja { color:#7dff9a; border-color:#7dff9a; } .zm-stamp.nein { color:#ff6b7a; border-color:#ff6b7a; transform:rotate(2deg); }
.zm-thinking { position:absolute; left:0; right:0; top:600px; text-align:center; font-size:30px; color:#ffe7b0; display:none; }
.zm-thinking.on { display:block; }
.zm-thinking i { display:inline-block; animation: zm-gavel .5s infinite alternate; transform-origin: 80% 80%; }
@keyframes zm-gavel { to { transform: rotate(-35deg); } }

.zm-final { position:absolute; inset:0; z-index:7; display:none; place-items:center; background:rgba(20,6,14,.82); }
.zm-final.on { display:grid; animation: zm-fade .4s; }
.zm-final .box { text-align:center; color:#fff; }
.zm-final h1 { margin:0 0 18px; font-family:"MGLora",Georgia,serif; font-style:italic; font-size:72px; color:#ffe7b0; text-shadow:0 5px 0 #7a4a10; }
.zm-final .tot { display:flex; gap:80px; justify-content:center; }
.zm-final .tot div { font-size:28px; } .zm-final .tot b { display:block; font-family:"MGAnton",Impact,sans-serif; font-weight:400; font-size:120px; color:var(--c); text-shadow:0 6px 0 rgba(0,0,0,.4); }
.zm-final .win { margin-top:20px; font-size:36px; font-weight:700; color:#ffd36b; }
.zm-root.rot .zm-stage { filter:saturate(1.6) contrast(1.15); }
.zm-root.rot2 .zm-logo, .zm-root.rot2 .zm-theme div { font-family:"Comic Sans MS","Comic Relief",cursive; font-style:normal; }
`;export{t as CSS};
