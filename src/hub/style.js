const o=`
#hub-layer{position:absolute;inset:0;pointer-events:none;z-index:24;overflow:hidden}
.hub-paper{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%) rotate(-1.5deg);width:min(560px,80vw);padding:26px 30px;
  background:#fffdf4;color:#2b2b38;box-shadow:0 12px 40px rgba(0,0,0,.45);border-radius:4px;animation:hubIn .35s ease-out;font-size:21px;line-height:1.45}
.hub-paper.out{opacity:0;transform:translate(-50%,-40%) rotate(3deg);transition:all .5s}
.hub-paper .hp-title{font-weight:700;font-size:15px;letter-spacing:.1em;text-transform:uppercase;opacity:.6;margin-bottom:8px}
.hp-hand{font-family:'Caveat',cursive;font-size:30px;background:repeating-linear-gradient(#fffdf4 0 37px,#c9dcf2 37px 38px);background-color:#fffdf4;border-left:3px solid #f0a0b8}
.hp-hand .hp-body{color:#3a2a6a}
.hp-amt{font-family:'Courier Prime',monospace;font-size:17px;background:#f4f1e4;border:2px solid #555}
.hp-amt .hp-body b{background:#222;color:#222}
.hp-screen{font-family:'VT323',monospace;font-size:24px;background:#14161c;color:#7ee0a1;border:2px solid #333;transform:translate(-50%,-50%)}
.hp-screen li{margin:4px 0;color:#d9dde8}
.hp-mag{font-family:'Anton',sans-serif;background:linear-gradient(135deg,#ffde59,#ff5e8a);color:#1b1b1b;font-size:24px}
.hp-mag .hp-body small{font-family:'Poppins',sans-serif;font-size:15px;display:block}
.hp-kalender{font-family:'Poppins',sans-serif;font-size:16px;background:#fff}
.hp-kalender .hp-body{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.hp-kalender .hp-body span{border:1px solid #f3c;border-radius:4px;padding:2px;font-size:11px;text-align:center;color:#c2185b}
.hp-kalender .hp-body span.r{background:#e53935;color:#fff}
.hp-blank{background:transparent;box-shadow:none;color:#fff;font-family:'Anton',sans-serif;font-size:42px;text-align:center;text-shadow:0 3px 0 #000}
@keyframes hubIn{from{opacity:0;transform:translate(-50%,-30%) scale(.8)}}
.hub-scr{position:absolute;inset:0;transition:opacity .7s}
.hub-scr.out{opacity:0}
.hub-scr i{position:absolute;width:var(--s);height:var(--s);border-radius:50%;transform:translate(-50%,-50%)}
.hub-scr-wet i{background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.75),rgba(160,200,255,.25) 45%,rgba(120,170,230,.08) 70%);box-shadow:0 0 6px rgba(255,255,255,.4);animation:hubDrip 3s linear forwards}
@keyframes hubDrip{to{transform:translate(-50%,40px)}}
.hub-scr-steam{background:radial-gradient(ellipse at center,rgba(255,255,255,.55),rgba(240,240,240,.85));backdrop-filter:blur(6px);animation:hubFadeIn 1.4s}
.hub-scr-foam i{background:radial-gradient(circle at 35% 35%,#fff,#eef6ff 60%,#cfe3f7);border:1px solid #fff;animation:hubGrow 2s ease-out backwards}
@keyframes hubGrow{from{transform:translate(-50%,-50%) scale(0)}}
.hub-scr-dark{background:radial-gradient(ellipse at center,rgba(0,0,0,.4),rgba(0,0,0,.96) 70%)}
.hub-scr-red{background:rgba(255,0,0,.3);mix-blend-mode:multiply}
.hub-scr-water{background:linear-gradient(to top,rgba(60,140,220,.55) 0,rgba(60,140,220,.35) 18%,transparent 19%)}
.hub-scr-water i{display:none}
.hub-scr-xray{background:rgba(40,60,255,.35);mix-blend-mode:screen;animation:hubBlink .12s steps(2) infinite}
.hub-scr-mute{display:flex;align-items:flex-start;justify-content:center;padding-top:16vh}
.hub-scr-mute span,.hub-scr-label span{background:#111;color:#fff;font:700 34px 'Anton',sans-serif;padding:8px 22px;border-radius:10px;border:3px solid #fff}
.hub-scr-label{display:flex;align-items:flex-end;justify-content:center;padding-bottom:24vh}
.hub-scr-lag{background:repeating-linear-gradient(0deg,transparent 0 3px,rgba(0,0,0,.15) 3px 4px);animation:hubBlink .3s steps(2) infinite}
.hub-scr-lag span{position:absolute;top:40%;left:50%;transform:translateX(-50%);background:#000;color:#f44;font:700 28px 'VT323',monospace;padding:6px 18px}
.hub-scr-pause{display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.2)}
.hub-scr-pause span{font:700 90px 'Anton';color:#fff;text-shadow:0 4px 0 #000}
.hub-scr-boot{background:#000;display:flex;align-items:center;justify-content:center}
.hub-scr-boot span{color:#fff;font:400 30px 'Poppins',sans-serif;letter-spacing:.2em}
@keyframes hubBlink{50%{opacity:.4}}
@keyframes hubFadeIn{from{opacity:0}}
canvas.hub-drunk{animation:hubDrunk 2.4s ease-in-out infinite}
@keyframes hubDrunk{0%,100%{transform:rotate(-2deg) translateX(-10px)}50%{transform:rotate(2deg) translateX(10px) skewX(2deg)}}
canvas.hub-shiver{animation:hubShiver .08s linear infinite}
@keyframes hubShiver{50%{transform:translate(2px,-2px)}}
canvas.hub-dizzy{animation:hubDizzy 1.2s linear infinite}
@keyframes hubDizzy{to{transform:rotate(360deg)}}
.hub-tint{position:absolute;inset:0;transition:opacity .4s}
.hub-tint.out{opacity:0}
.hub-bigtext{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;animation:hubPunch .25s ease-out}
.hub-bigtext span{font:400 min(13vw,140px)/1 'Anton',sans-serif;color:#fff;-webkit-text-stroke:5px #000;text-shadow:0 8px 0 #c2185b,0 0 40px #ff0;transform:rotate(-4deg);text-align:center}
.hub-bigtext.out{opacity:0;transition:opacity .4s}
.hub-bigtext.huge span{font-size:min(20vw,240px);color:#ff0;text-shadow:0 10px 0 #f0f,0 0 60px #f00}
.hub-bigtext.small span{font-size:min(7vw,70px)}
@keyframes hubPunch{from{transform:scale(2.4);opacity:0}}
.hub-badges{position:absolute;left:14px;bottom:86px;display:flex;flex-direction:column;gap:4px;align-items:flex-start}
.hub-badges span{background:rgba(20,16,30,.72);color:#fff;font:600 13px 'Poppins',sans-serif;padding:3px 10px;border-radius:12px}
.hub-hand{position:absolute;right:24px;bottom:90px;background:rgba(255,255,255,.92);color:#333;font:600 15px 'Poppins',sans-serif;padding:8px 14px;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.hub-hand b{font-size:26px;vertical-align:middle;margin-right:6px}
/* Viecher-Karte */
.hub-card{position:absolute;left:50%;top:50%;width:min(380px,70vw);transform:translate(-50%,-50%) rotate(-2deg);border-radius:22px;padding:14px;
  background:linear-gradient(160deg,#ffe259,#ff4fa0 45%,#7b2ff7);box-shadow:0 0 0 4px #fff,0 0 60px #ff0,0 20px 60px rgba(0,0,0,.6);animation:hubCard .6s cubic-bezier(.2,1.6,.4,1)}
@keyframes hubCard{from{transform:translate(-50%,-50%) rotate(-40deg) scale(.1);opacity:0}}
.hub-card.out{opacity:0;transform:translate(-50%,-80%) rotate(8deg) scale(.7);transition:all .5s}
.hub-card img{width:100%;border-radius:14px;display:block;border:3px solid #fff}
.hub-card .nr{position:absolute;top:22px;left:22px;background:#000;color:#ff0;font:700 18px 'Anton';padding:2px 10px;border-radius:8px}
.hub-card .rar{position:absolute;top:22px;right:22px;background:#fff;color:#c2185b;font:700 14px 'Poppins';padding:3px 10px;border-radius:8px}
.hub-card .nm{font:400 30px/1.05 'Anton',sans-serif;color:#fff;-webkit-text-stroke:1.5px #000;margin:10px 4px 6px;text-shadow:0 3px 0 #000}
.hub-card .sb{background:rgba(255,255,255,.92);border-radius:12px;padding:8px 12px;font:500 15px/1.35 'Poppins',sans-serif;color:#222}
.hub-card .fo{font:600 12px 'Poppins';color:#fff;margin:6px 4px 0;opacity:.9}
.hub-card .who{font:700 13px 'Poppins';color:#ff0;text-align:center;margin-top:6px}
/* Album */
.hub-album{position:absolute;inset:6vh 8vw;background:#1b1430ee;border:3px solid #ff4fa0;border-radius:20px;padding:18px 22px;pointer-events:auto;color:#fff;font-family:'Poppins',sans-serif;display:flex;flex-direction:column}
.hub-album h2{margin:0 0 4px;font:400 34px 'Anton';color:#ffe259;letter-spacing:.03em}
.hub-album .sub{font-size:14px;opacity:.8;margin-bottom:10px}
.hub-album .grid{display:grid;grid-template-columns:repeat(8,1fr);gap:8px;overflow:auto}
.hub-album .sl{position:relative;border-radius:10px;overflow:hidden;background:#000;aspect-ratio:1;border:2px solid #444}
.hub-album .sl img{width:100%;height:100%;object-fit:cover;display:block}
.hub-album .sl.no img{filter:brightness(0) opacity(.6)}
.hub-album .sl.other{border-color:#3c7fc4}.hub-album .sl.mine{border-color:#ffe259}
.hub-album .sl span{position:absolute;left:0;right:0;bottom:0;background:#000b;font-size:10px;padding:2px 4px;line-height:1.2}
.hub-album .sl b{position:absolute;top:2px;left:4px;font:700 11px 'Anton';color:#ff0;text-shadow:0 1px 0 #000}
.hub-album .close{position:absolute;right:20px;top:16px;font-size:13px;opacity:.7}
/* Klau-Alarm */
.hub-alarm{position:absolute;inset:0;border:14px solid #f00;animation:hubAlarm .4s steps(2) infinite;display:flex;justify-content:center}
.hub-alarm div{margin-top:12vh;background:#e00;color:#fff;font:400 44px 'Anton';padding:8px 30px;border:4px solid #fff;height:fit-content;text-align:center}
.hub-alarm small{display:block;font:600 18px 'Poppins'}
@keyframes hubAlarm{50%{border-color:#ff0}}
/* Shop */
.hub-shop{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(820px,92vw);max-height:86vh;overflow:auto;pointer-events:auto;
  background:#2a1d12;border:4px solid #c9932e;border-radius:18px;box-shadow:0 20px 70px #000c;color:#f6e7c8;font-family:'Poppins',sans-serif;padding:16px 20px}
.hub-shop h2{margin:0;font:400 36px 'Anton';color:#ffd34d;text-shadow:0 3px 0 #000}
.hub-shop .sub{font-size:13px;opacity:.8;margin-bottom:6px}
.hub-shop .aura{position:absolute;right:22px;top:20px;background:#000;padding:6px 12px;border-radius:10px;font:700 18px 'VT323',monospace;color:#7f7}
.hub-shop .ins{background:#000;color:#ffb3c9;font:italic 600 15px 'Poppins';padding:8px 12px;border-radius:10px;margin:6px 0 10px;min-height:20px}
.hub-shop .items{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}
.hub-shop button{background:#4a3520;border:2px solid #7a5a30;border-radius:12px;color:#fff;padding:8px;text-align:left;cursor:pointer;font-family:inherit}
.hub-shop button:hover{background:#6a4a28;border-color:#ffd34d}
.hub-shop button.owned{border-color:#7f7}.hub-shop button.worn{background:#2f5a2f}
.hub-shop button .ic{font-size:26px;float:right}
.hub-shop button .n{font-weight:700;font-size:14px}.hub-shop button .p{font:700 16px 'VT323',monospace;color:#ffd34d}
.hub-shop button .d{font-size:11px;opacity:.75}
.hub-shop .foot{margin-top:10px;font-size:12px;opacity:.7}
.hub-shop .hamster{position:absolute;left:-10px;bottom:-10px;font-size:60px;transform:rotate(-10deg)}
.hub-phase{position:absolute;left:50%;top:14vh;transform:translateX(-50%);background:#fff;color:#333;border-radius:16px;padding:10px 22px;font:600 16px 'Poppins';box-shadow:0 8px 30px rgba(0,0,0,.3);animation:hubIn .4s;text-align:center}
.hub-phase b{display:block;font:400 26px 'Anton';color:#e8628f}
.hub-phase.out{opacity:0;transition:opacity .6s}
.hub-sewer-ui{position:absolute;left:50%;top:9vh;transform:translateX(-50%);color:#9f9;font:400 40px 'VT323',monospace;text-shadow:0 0 10px #0f0;text-align:center}
`;export{o as HUB_CSS};
