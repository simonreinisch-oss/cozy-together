const a=String.raw`
.cx-layer{position:absolute;inset:0;pointer-events:none;overflow:hidden;font-family:Poppins,system-ui,sans-serif}
.cx-layer .kbd{display:inline-block;padding:1px 7px;border-radius:5px;background:#fff;color:#222;border:1px solid #999;border-bottom-width:3px;font:700 13px Barlow,system-ui;margin:0 2px}
@keyframes cxPop{0%{transform:scale(.3)}60%{transform:scale(1.12)}100%{transform:scale(1)}}
@keyframes cxShake{0%,100%{transform:translate(0,0)}25%{transform:translate(-4px,2px)}50%{transform:translate(3px,-3px)}75%{transform:translate(-2px,-1px)}}
@keyframes cxBlink{50%{opacity:.25}}
@keyframes cxSpin{to{transform:rotate(360deg)}}
@keyframes cxFloat{50%{transform:translateY(-10px)}}

/* ---------- kleine Banner / Hinweise ---------- */
.cx-banner{display:flex;justify-content:center;align-items:flex-start;padding-top:12vh}
.cx-banner>div{animation:cxPop .35s ease-out}
.cx-banner.cx-small>div,.cx-swapflag>div,.cx-glitterme>div,.cx-subsflag>div,.cx-small-t{background:rgba(20,14,30,.82);color:#fff;font:600 17px Poppins,sans-serif;padding:8px 18px;border-radius:999px;box-shadow:0 4px 18px rgba(0,0,0,.35)}
.cx-swapflag,.cx-glitterme,.cx-subsflag{display:flex;justify-content:center;align-items:flex-start;padding-top:21vh}
.cx-subsflag>div{background:#0b7a3b;font-size:15px}
.cx-fs>div{background:linear-gradient(90deg,#ff4f8b,#ffb36b);color:#fff;font:400 26px Anton,Impact,sans-serif;letter-spacing:1px;padding:10px 26px;border-radius:10px;transform:rotate(-2deg)}
.cx-boom-t{background:#000;color:#ffe600;font:400 34px Anton,Impact,sans-serif;padding:8px 26px;border:4px solid #ffe600;transform:rotate(-3deg);animation:cxShake .25s infinite}
.cx-boom-t b{color:#ff2d2d;font-size:44px}
.cx-aurainfl{background:linear-gradient(90deg,#1b8a3a,#7cff6b,#1b8a3a);color:#08310f;font:400 38px Anton,Impact,sans-serif;padding:10px 30px;border-radius:8px;box-shadow:0 0 40px #7cff6b}
.cx-epic{margin-top:-6vh;color:#f6e7b0;font:italic 600 30px Lora,serif;letter-spacing:6px;text-shadow:0 2px 12px #000}
.cx-fridge{background:#cfefff;color:#124;font:600 20px Poppins;padding:10px 20px;border-radius:12px;border:3px solid #fff}
.cx-selfhead .cx-selftag,.cx-allmimi .cx-selftag,.cx-grey .cx-selftag{position:absolute;left:50%;bottom:16vh;transform:translateX(-50%);background:rgba(0,0,0,.78);color:#fff;font:700 22px Poppins;padding:6px 16px;border-radius:999px;white-space:nowrap}
.cx-nose{position:absolute;left:50%;bottom:-11vh;width:26vh;height:26vh;margin-left:-13vh;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8f8f,#e00 45%,#900);box-shadow:0 0 40px rgba(255,0,0,.4);opacity:.92}

/* ---------- Fake-Update ---------- */
.cx-update{background:rgba(15,10,25,.55);display:flex;align-items:center;justify-content:center}
.cx-upd-box{width:min(560px,80vw);background:#fff8f3;border-radius:22px;padding:28px 34px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,.5);color:#5b3a4a;animation:cxPop .4s}
.cx-upd-logo{font:400 42px Caveat,cursive;color:#e0567f}
.cx-upd-t{font:600 18px Poppins;margin:4px 0 16px}
.cx-upd-bar{height:16px;border-radius:9px;background:#f3d9e2;overflow:hidden}.cx-upd-bar i{display:block;height:100%;background:linear-gradient(90deg,#ff7aa8,#ffb36b);transition:width .4s}
.cx-upd-p{font:700 30px Barlow;margin-top:10px}.cx-upd-n{font:500 14px Poppins;opacity:.8;margin-top:6px}

/* ---------- rosa Bluescreen ---------- */
body.cx-pink .fx-crash{background:#f7a8c8!important;color:#4a1030!important}
body.cx-pink .fx-crash .crash-face{color:#fff}

/* ---------- Ladebildschirm ---------- */
.cx-loading{background:radial-gradient(circle at 50% 40%,#fff6f0,#fbe1e8);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;color:#7a4a5e}
.cx-ld-heart{font-size:90px;color:#ff7aa8;animation:cxFloat 1.2s infinite}
.cx-ld-t{font:400 46px Caveat,cursive}
.cx-ld-bar{width:340px;height:10px;border-radius:6px;background:#f3d1dd;overflow:hidden}.cx-ld-bar i{display:block;height:100%;width:40%;background:#ff7aa8;animation:cxLd 1.6s infinite alternate}
@keyframes cxLd{from{margin-left:-40%}to{margin-left:100%}}
.cx-ld-tip{font:600 22px Poppins;margin-top:20px}.cx-ld-small{font:500 13px Poppins;opacity:.6}

/* ---------- Hochformat ---------- */
.cx-v-side{position:absolute;top:0;bottom:0;width:calc(50% - 28.125vh);backdrop-filter:blur(22px) brightness(.55) saturate(1.3);-webkit-backdrop-filter:blur(22px) brightness(.55)}
.cx-v-side.l{left:0;border-right:2px solid #000}.cx-v-side.r{right:0;border-left:2px solid #000}
.cx-v-ui{position:absolute;right:calc(50% - 28.125vh + 12px);bottom:22vh;display:flex;flex-direction:column;gap:18px;text-align:center;color:#fff;font-size:34px;text-shadow:0 2px 6px #000}
.cx-v-ui small{font:700 13px Poppins}.cx-v-disc{animation:cxSpin 3s linear infinite;background:#222;border-radius:50%;width:46px;height:46px;line-height:46px;font-size:24px;margin:auto}
.cx-v-cap{position:absolute;left:calc(50% - 28.125vh + 14px);bottom:12vh;width:42vh;color:#fff;font:500 15px Poppins;text-shadow:0 1px 4px #000}
.cx-v-part{display:inline-block;margin-top:8px;background:#fe2c55;padding:4px 10px;border-radius:6px;font-weight:700}

/* ---------- Ragebait ---------- */
.cx-rage{background:rgba(255,220,0,.12)}
.cx-rage-frame{position:absolute;inset:0;border:14px solid #ff1a1a;box-shadow:inset 0 0 60px rgba(255,0,0,.5)}
.cx-rage-text{position:absolute;left:4vw;top:6vh;width:58vw;font:400 64px/1.02 Anton,Impact,sans-serif;color:#ffe600;-webkit-text-stroke:3px #000;text-shadow:6px 6px 0 #000;transform:rotate(-3deg);animation:cxPop .3s}
.cx-rage-text span{font-size:38px;color:#fff}
.cx-rage-face{position:absolute;right:4vw;top:8vh;font-size:190px;filter:drop-shadow(0 0 20px #fff) saturate(2);animation:cxPop .4s}
.cx-rage-mimi{position:absolute;right:5vw;top:42vh;background:#ff1a1a;color:#fff;font:400 26px Anton,Impact;padding:2px 12px;transform:rotate(4deg)}
.cx-rage-arrow{position:absolute;filter:drop-shadow(4px 4px 0 #000)}
.cx-rage-circle{position:absolute;width:140px;height:140px;border:9px solid #ff1a1a;border-radius:50%;box-shadow:0 0 0 4px #000}
.cx-rage-dur{position:absolute;right:16px;bottom:22px;background:rgba(0,0,0,.85);color:#fff;font:700 18px Barlow;padding:2px 8px;border-radius:4px}
.cx-rage-bar{position:absolute;left:0;right:0;bottom:0;height:8px;background:rgba(255,255,255,.4)}.cx-rage-bar i{display:block;height:100%;width:64%;background:#ff0000}

/* ---------- 6 7 ---------- */
.cx-67-n{position:absolute;top:-60vh;font:400 52vh/1 Anton,Impact,sans-serif;color:#fff;-webkit-text-stroke:8px #000;text-shadow:12px 12px 0 #ff2d55}
.cx-67-n.six{left:6vw;animation:cx67in .5s ease-in forwards,cx67sway 1.1s .5s ease-in-out infinite}
.cx-67-n.seven{right:6vw;animation:cx67in .5s .35s ease-in forwards,cx67sway 1.1s .85s ease-in-out infinite reverse}
@keyframes cx67in{to{top:14vh}}
@keyframes cx67sway{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(9vh) rotate(6deg)}}

/* ---------- Fake-Abspann ---------- */
.cx-credits{background:#000;color:#fff;overflow:hidden}
.cx-cr-half{position:absolute;top:0;bottom:0;width:50%;background:#000;transition:transform .9s cubic-bezier(.6,-0.2,.7,1)}
.cx-cr-half.l{left:0}.cx-cr-half.r{right:0}
.cx-cr-roll{position:absolute;left:0;right:0;top:100%;text-align:center;animation:cxRoll 6s linear forwards}
@keyframes cxRoll{to{top:-80%}}
.cx-cr-big{font:400 54px Lora,serif;margin:30px 0 40px;letter-spacing:4px}.cx-cr-big.small{font-size:30px;margin-top:60px}
.cx-cr-row{display:flex;justify-content:center;gap:24px;font:400 22px Lora,serif;margin:12px 0}.cx-cr-row span{width:280px;text-align:right;opacity:.6}.cx-cr-row b{width:280px;text-align:left;font-weight:400}
.cx-credits.rip{background:transparent}.cx-credits.rip .cx-cr-roll{opacity:0;transition:opacity .2s}
.cx-credits.rip .cx-cr-half.l{transform:translateX(-105%) rotate(-8deg)}.cx-credits.rip .cx-cr-half.r{transform:translateX(105%) rotate(8deg)}
.cx-credits.rip .cx-cr-half.l{clip-path:polygon(0 0,100% 0,92% 12%,100% 25%,90% 40%,100% 55%,93% 70%,100% 85%,95% 100%,0 100%)}

/* ---------- Pfannkuchen-Jumpscare ---------- */
.cx-jump{background:#000}
.cx-pk{position:absolute;left:50%;top:50%;width:80vh;height:80vh;margin:-40vh;border-radius:50%;background:radial-gradient(circle at 45% 40%,#f8d07a,#e3a24a 60%,#9c5b1c);transform:scale(.1);opacity:0;box-shadow:0 0 120px rgba(255,180,60,.4)}
.cx-jump.on .cx-pk{animation:cxJump .25s ease-out forwards}
@keyframes cxJump{to{transform:scale(1);opacity:1}}
.cx-pk-eye{position:absolute;top:30%;width:18%;height:18%;border-radius:50%;background:#fff}.cx-pk-eye::after{content:"";position:absolute;left:30%;top:30%;width:40%;height:40%;border-radius:50%;background:#000}
.cx-pk-eye.l{left:24%}.cx-pk-eye.r{right:24%}
.cx-pk-mouth{position:absolute;left:44%;top:62%;width:12%;height:7%;border-radius:50%;background:#4a1d00}
.cx-pk-syrup{position:absolute;left:10%;right:10%;top:0;height:20%;border-radius:50% 50% 40% 40%;background:rgba(160,70,0,.5)}
.cx-pk-buh{position:absolute;left:0;right:0;bottom:8vh;text-align:center;color:#ffd;font:italic 300 18px Poppins;opacity:0}.cx-jump.on .cx-pk-buh{opacity:.8;transition:opacity .2s .4s}

/* ---------- Popup ---------- */
.cx-pop{position:absolute;width:360px;background:#ece9d8;border:2px solid #0a246a;border-radius:6px 6px 2px 2px;box-shadow:6px 8px 0 rgba(0,0,0,.35);font:13px Tahoma,Verdana,sans-serif;color:#000;animation:cxPop .25s}
.cx-sorry,.cx-popup-wrap{pointer-events:none}.cx-sorry .cx-pop{left:50%;top:40%;transform:translate(-50%,-50%);animation:none}
.cx-pop-t{display:flex;justify-content:space-between;align-items:center;background:linear-gradient(#0a5fd8,#0a3aa8);color:#fff;font-weight:700;padding:5px 6px 5px 10px}
.cx-pop.trap .cx-pop-t{background:linear-gradient(#e33,#a00)}
.cx-pop-x{background:#d9452c;border:1px solid #fff;border-radius:3px;width:20px;height:20px;line-height:18px;text-align:center;font-size:12px}
.cx-pop-b{padding:16px 14px;font-size:14px;line-height:1.35}
.cx-pop-k{display:flex;gap:8px;justify-content:flex-end;padding:0 12px 12px}.cx-pop-k span{border:1px solid #003c74;border-radius:3px;padding:4px 14px;background:linear-gradient(#fff,#e3e3db)}
.cx-pop-hint{background:#fff3c4;border-top:1px solid #c9b46a;padding:6px 10px;font-size:12px}
.cx-popup-other{display:flex;justify-content:flex-start;align-items:flex-start;padding:90px 0 0 18px}
.cx-pop-mini{background:rgba(10,36,106,.9);color:#fff;font:600 14px Poppins;padding:10px 14px;border-radius:10px;border:2px solid #7fb2ff;animation:cxPop .3s}

/* ---------- zweiter Mauszeiger ---------- */
.cx-cur{position:absolute;left:0;top:0;filter:drop-shadow(2px 3px 1px rgba(0,0,0,.5))}
.cx-cur-sel{position:absolute;border:2px dashed #2a6df4;background:rgba(42,109,244,.18);opacity:0;transition:opacity .15s}.cx-cur-sel.on{opacity:1}
.cx-cur-ctx{position:absolute;background:#f6f6f6;border:1px solid #999;box-shadow:3px 3px 0 rgba(0,0,0,.3);font:13px Tahoma,sans-serif;padding:6px 18px;line-height:1.7;opacity:0;color:#000}.cx-cur-ctx.on{opacity:1}

/* ---------- Viech ---------- */
.cx-viech{display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.35)}
.cx-viech-rays{position:absolute;left:50%;top:50%;width:220vmax;height:220vmax;margin:-110vmax;background:repeating-conic-gradient(#ffe600 0 10deg,#ff3d7f 10deg 20deg);opacity:.55;animation:cxSpin 6s linear infinite}
.cx-viech-card{position:relative;width:min(430px,60vw);background:linear-gradient(#fff,#ffe9f5);border:8px solid #fff;border-radius:18px;box-shadow:0 0 0 6px #000,0 30px 80px rgba(0,0,0,.6);text-align:center;padding:14px 16px 18px;animation:cxPop .3s;transform:rotate(-2deg)}
.cx-viech-card img{width:100%;border-radius:10px;display:block}
.cx-viech-ph{font-size:130px;line-height:240px;background:linear-gradient(135deg,#7cf,#f7c);border-radius:10px;filter:saturate(2.2) contrast(1.3)}
.cx-viech-nr{font:700 14px Barlow;letter-spacing:3px;color:#b0306a}
.cx-viech-name{font:400 40px/1.05 Anton,Impact,sans-serif;color:#000;margin-top:10px;text-transform:uppercase}
.cx-viech-sb{font:500 14px Poppins;color:#333;margin-top:6px}
.cx-viech-alarm{position:absolute;top:5vh;left:0;right:0;text-align:center;font:400 54px Anton,Impact;color:#fff;-webkit-text-stroke:3px #000;animation:cxBlink .3s infinite}

/* ---------- Emoji-Haufen ---------- */
.cx-pile span{position:absolute;opacity:0;animation:cxPileIn .4s forwards;filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}
@keyframes cxPileIn{from{opacity:0;margin-bottom:60vh}to{opacity:1;margin-bottom:0}}
.cx-pile.out span{transition:opacity 1.5s;opacity:0!important}

/* ---------- Chat-Flut ---------- */
#chat.cx-chat-big{left:4vw!important;right:4vw!important;top:6vh!important;bottom:18vh!important;width:auto!important;height:auto!important;max-height:none!important;font-size:26px!important;z-index:28!important;transform:rotate(-1deg);transition:all .3s;background:rgba(14,8,22,.9)!important}
#chat.cx-chat-big .msgs{max-height:none!important;height:calc(100% - 40px)!important}

/* ---------- Deep-Fried ---------- */
.cx-flare{position:absolute;width:24px;height:24px;margin:-12px;border-radius:50%;background:#fff;box-shadow:0 0 30px 18px #ff2020,0 0 90px 50px rgba(255,40,0,.6),0 0 0 2px #fff;animation:cxFlare .5s infinite alternate}
.cx-flare::before,.cx-flare::after{content:"";position:absolute;left:50%;top:50%;width:420px;height:6px;margin:-3px -210px;background:linear-gradient(90deg,transparent,#fff,transparent)}
.cx-flare::after{transform:rotate(90deg);width:220px;margin-left:-110px}
@keyframes cxFlare{to{transform:scale(1.3)}}
.cx-fry-st{position:absolute;font-size:110px;filter:saturate(3) contrast(1.6);animation:cxShake .2s infinite}.cx-fry-st.a{left:5vw;bottom:8vh}.cx-fry-st.b{right:6vw;top:10vh}.cx-fry-st.c{right:22vw;bottom:14vh;font-size:80px}
.cx-fry-noise{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,120,0,.08) 0 3px,transparent 3px 7px),repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 8px,transparent 8px 16px);mix-blend-mode:hard-light}

/* ---------- Wetter (Kevin-Regen) ---------- */
.cx-weather{display:flex;align-items:flex-start;justify-content:center;padding-top:21vh}
.cx-wx{background:#1d4ed8;color:#fff;font:600 18px Barlow;padding:8px 18px;border-left:10px solid #fbbf24}.cx-wx b{font:400 22px Anton;margin-right:12px;color:#fbbf24}

/* ---------- Steuerung, Lag, Rewind, NPC ---------- */
.cx-invert{display:flex;justify-content:center;padding-top:14vh}.cx-invert div{font:400 44px Anton,Impact;color:#fff;-webkit-text-stroke:2px #000;transform:rotate(180deg);animation:cxShake .3s infinite}
.cx-ping{position:absolute;left:50%;transform:translateX(-50%);top:16vh;background:#200;color:#f44;font:700 20px Barlow;padding:6px 12px;border:2px solid #f44;animation:cxBlink .4s infinite}
.cx-lag-spin{position:absolute;left:50%;top:45%;font-size:64px;animation:cxSpin 1s linear infinite}
.cx-rewind{background:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 2px,transparent 2px 4px);filter:contrast(1.2)}
.cx-rw{position:absolute;left:50%;transform:translateX(-50%);top:18vh;font:400 64px VT323,monospace;color:#fff;background:rgba(0,0,40,.55);padding:0 22px;text-shadow:3px 3px 0 #00f;animation:cxBlink .8s steps(2) infinite}
.cx-rw-time{position:absolute;left:50%;transform:translateX(-50%);top:29vh;font:400 36px VT323,monospace;color:#fff;background:rgba(0,0,40,.55);padding:0 12px}
.cx-rw-lines{position:absolute;left:0;right:0;height:14vh;top:60%;background:rgba(255,255,255,.12);animation:cxRw .4s linear infinite}
@keyframes cxRw{from{top:100%}to{top:-15%}}
.cx-npcmode{box-shadow:inset 0 0 0 6px #ffd400}
.cx-npc-tag{position:absolute;left:50%;top:12vh;transform:translateX(-50%);background:#ffd400;color:#000;font:700 18px Barlow;padding:6px 14px}
.cx-npc-q{position:absolute;left:50%;top:24vh;margin-left:-20px;font:400 70px Anton;color:#ffd400;-webkit-text-stroke:3px #000;animation:cxFloat 1s infinite}
.cx-slowmo{box-shadow:inset 0 0 220px 80px rgba(0,0,0,.6)}
.cx-slow-t{position:absolute;right:30px;bottom:30px;font:italic 400 40px Lora,serif;color:#fff;letter-spacing:12px;opacity:.85}
.cx-wheel-t{position:absolute;left:50%;top:8vh;transform:translateX(-50%);background:#ff8a1c;color:#fff;font:400 26px Anton;padding:6px 16px;white-space:nowrap}

/* ---------- Schwerkraft ---------- */
.cx-grav-t{position:absolute;left:0;right:0;top:15vh;text-align:center;font:400 58px Anton,Impact;color:#fff;-webkit-text-stroke:2px #1b2a6b;text-shadow:0 10px 0 rgba(27,42,107,.35);animation:cxFloat 1.6s ease-in-out infinite}
.cx-grav-t b{color:#7fd0ff}.cx-grav-t.side{transform:rotate(-12deg)}
.cx-grav-sub{position:absolute;left:0;right:0;top:27vh;text-align:center;font:600 18px Poppins;color:#fff;text-shadow:0 2px 6px #000}

/* ---------- Flauschi-Alarm ---------- */
.cx-alarm{position:absolute;left:0;right:0;top:15vh;text-align:center}
.cx-glitterme i{position:absolute;font-style:normal;animation:cxTw 1.1s ease-in-out infinite alternate;filter:drop-shadow(0 0 6px #fff)}@keyframes cxTw{from{transform:scale(.5) rotate(-20deg);opacity:.4}to{transform:scale(1.2) rotate(20deg);opacity:1}}
.cx-flood-w{position:absolute;left:0;right:0;bottom:0;height:0;background:linear-gradient(rgba(90,180,255,.35),rgba(30,110,220,.6));border-top:3px solid rgba(255,255,255,.7);animation:cxFlood 6s ease-in forwards}@keyframes cxFlood{to{height:24vh}}.cx-flood-t{position:absolute;left:50%;transform:translateX(-50%);top:22vh;background:#1e6edc;color:#fff;font:600 16px Poppins;padding:4px 12px;border-radius:8px}
.cx-fridge-big{display:flex;flex-direction:column;align-items:center;gap:4px}.cx-fridge-big b{background:#bfe9ff;color:#03466e;font:400 36px Anton,Impact;padding:4px 22px;border:4px solid #fff;box-shadow:0 0 24px #7fd3ff;animation:cxShake .6s infinite}.cx-fridge-big span{background:rgba(0,0,0,.7);color:#fff;font:600 15px Poppins;padding:4px 12px;border-radius:999px}
.cx-amt{margin-top:7vh;background:#e9e4d4;color:#222;border:3px double #555;padding:8px 26px;text-align:center;transform:rotate(-1.5deg);box-shadow:0 8px 24px rgba(0,0,0,.4);font-family:'Courier Prime',monospace}.cx-amt small{display:block;font:700 12px 'Courier Prime',monospace;letter-spacing:2px;opacity:.7}.cx-amt b{display:block;font:400 38px Anton;color:#b00;letter-spacing:3px}.cx-amt span{font:600 14px 'Courier Prime',monospace}
.cx-karaoke{display:flex;flex-direction:column;align-items:center;gap:4px}.cx-karaoke b{background:linear-gradient(90deg,#ff4fd8,#7a5cff);color:#fff;font:400 40px Anton,Impact;padding:4px 24px;border-radius:10px;box-shadow:0 0 26px #ff4fd8;animation:cxShake .5s infinite}.cx-karaoke span{color:#fff;font:600 15px Poppins;text-shadow:0 2px 4px #000}
.cx-alarm b{display:inline-block;background:#e00;color:#fff;font:400 34px Anton,Impact;padding:6px 22px;border:4px solid #fff;box-shadow:0 0 30px #f00;animation:cxBlink .35s infinite}
.cx-alarm small{display:block;margin-top:8px;font:600 16px Poppins;color:#fff;text-shadow:0 2px 4px #000}

/* ---------- Lava ---------- */
.cx-lava-t{position:absolute;left:0;right:0;top:20vh;text-align:center;font:bold 64px Arial,sans-serif;color:#ff7a00;text-shadow:0 0 18px #ff2000,4px 4px 0 #500;animation:cxShake .4s infinite}
.cx-lava-glow{position:absolute;left:0;right:0;bottom:0;height:32vh;background:linear-gradient(transparent,rgba(255,80,0,.55));animation:cxBlink 1.2s infinite}
.cx-lava-c{position:absolute;left:50%;top:31vh;transform:translateX(-50%);font:400 60px Anton;color:#fff;-webkit-text-stroke:2px #900}

/* ---------- Alle sind Mimi ---------- */
.cx-hair{position:absolute;top:-5vh;bottom:-5vh;width:16vw;background:linear-gradient(90deg,#ff9ec7,#ffcde2 70%,transparent);filter:blur(2px)}.cx-hair.l{left:-3vw}.cx-hair.r{right:-3vw;transform:scaleX(-1)}

/* ---------- FPS ---------- */
.cx-fps div{position:absolute;left:50%;transform:translateX(-50%);top:16vh;font:400 56px VT323,monospace;color:#ff0;background:rgba(0,0,0,.6);padding:0 14px}.cx-fps small{font-size:28px;color:#fff}

/* ---------- DLC ---------- */
.cx-dlc{display:flex;align-items:center;justify-content:center}
.cx-dlc-box{background:linear-gradient(160deg,#1b2838,#2a475e);color:#c7d5e0;width:420px;border-radius:6px;box-shadow:0 20px 60px rgba(0,0,0,.6);padding:20px 24px;font:500 16px Barlow;animation:cxPop .3s}
.cx-dlc-h{font:700 13px Barlow;letter-spacing:3px;color:#66c0f4}.cx-dlc-t{font:600 34px Barlow;color:#fff;margin:6px 0}
.cx-dlc-p{font-size:22px}.cx-dlc-p s{opacity:.5;margin-right:6px}.cx-dlc-p b{background:#4c6b22;color:#beee11;padding:2px 10px;border-radius:3px}
.cx-dlc-f{margin:12px 0;color:#9fb8cc}.cx-dlc-k{background:#5c7e10;color:#fff;text-align:center;padding:10px;border-radius:3px;font-weight:700}

/* ---------- Mimi-Gesicht (CSS) ---------- */
.cx-mf{position:relative;width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 50% 60%,#ffe3d3,#f7c9b4)}
.cx-mf .hair{position:absolute;left:-6%;right:-6%;top:-8%;height:52%;border-radius:50% 50% 30% 30%;background:linear-gradient(#ff8fc0,#ff6aa8)}
.cx-mf .eye{position:absolute;top:44%;width:17%;height:22%;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff 0 12%,#6b3cff 13% 55%,#1a0b40 56%)}.cx-mf .eye.l{left:24%}.cx-mf .eye.r{right:24%}
.cx-mf .blush{position:absolute;top:66%;width:14%;height:7%;border-radius:50%;background:rgba(255,100,140,.45)}.cx-mf .blush.l{left:14%}.cx-mf .blush.r{right:14%}
.cx-mf .mouth{position:absolute;left:43%;top:72%;width:14%;height:8%;border-radius:0 0 50% 50%;background:#c23a5a}

/* ---------- Videoanruf ---------- */
.cx-call-win{position:absolute;right:28px;top:110px;width:230px;background:rgba(20,10,30,.92);border-radius:22px;padding:16px;text-align:center;color:#fff;box-shadow:0 10px 40px rgba(0,0,0,.5);animation:cxPop .4s}
.cx-call-face{width:150px;height:150px;margin:0 auto;border-radius:50%;overflow:hidden;border:5px solid #ff7aa8;box-shadow:0 0 0 6px rgba(255,122,168,.3);animation:cxRing 1s infinite}
@keyframes cxRing{50%{box-shadow:0 0 0 14px rgba(255,122,168,.05)}}
.cx-mama{font-size:110px;line-height:150px;background:#fde68a}
.cx-call-name{font:600 16px Poppins;margin-top:10px}.cx-call-time{font:500 13px Barlow;opacity:.7}
.cx-call-btns{display:flex;justify-content:center;gap:16px;margin-top:10px}.cx-call-btns span{width:42px;height:42px;border-radius:50%;line-height:42px;font-size:20px}.cx-call-btns .r{background:#e53935}.cx-call-btns .g{background:#555}

/* ---------- Selfie ---------- */
.cx-selfie{display:flex;align-items:center;justify-content:center}
.cx-pola{background:#fdfdf8;padding:16px 16px 54px;width:340px;box-shadow:0 20px 60px rgba(0,0,0,.6);transform:rotate(-5deg);animation:cxPop .35s}
.cx-pola-img{position:relative;height:300px;background:linear-gradient(160deg,#ffd6e8,#b9d7ff);overflow:hidden}
.cx-pola-mimi{position:absolute;left:20px;top:40px;width:180px;height:180px}.cx-pola-mimi .peace{position:absolute;right:-30px;top:-10px;font-size:54px;font-style:normal}
.cx-pola-p{position:absolute;right:30px;bottom:20px;width:110px;height:110px;border-radius:50%;background:#ffe0c8;font-size:84px;line-height:110px;text-align:center}
.cx-pola-cut{position:absolute;right:-6px;top:10px;width:90px;height:150px;border:3px dashed #555;background:#fdfdf8;font:12px Barlow;color:#555;padding:4px}
.cx-pola-cap{font:400 28px Caveat,cursive;color:#333;margin-top:12px;text-align:center}

/* ---------- Festnetz ---------- */
.cx-phone{display:flex;justify-content:center;align-items:flex-start;padding-top:16vh}
.cx-phone-box{display:flex;gap:16px;align-items:center;background:#fff;color:#222;padding:14px 22px;border-radius:14px;border:4px solid #e53935;font:500 17px Poppins;animation:cxShake .15s infinite}
.cx-phone-ic{font-size:54px}

/* ---------- falsches Spiel ---------- */
.cx-wrong{display:flex;align-items:center;justify-content:center;background:radial-gradient(#3a1d0a,#000)}
.cx-wrong-card{text-align:center;color:#e8c66a;font-family:Lora,serif}.cx-wrong-k{letter-spacing:10px;font-size:18px;opacity:.8}
.cx-wrong-t{font:600 64px Lora,serif;text-shadow:0 0 30px #b8860b}.cx-wrong-s{font:italic 24px Lora;opacity:.8}
.cx-wrong.glitch{animation:cxGl .12s steps(2) infinite;filter:hue-rotate(90deg) contrast(2)}
@keyframes cxGl{50%{transform:translateX(-14px) skewX(8deg)}}

/* ---------- Phonk / laut / Stille ---------- */
.cx-phonk{animation:cxPh .46s infinite}
@keyframes cxPh{0%{box-shadow:inset 0 0 0 0 rgba(140,0,255,.0)}10%{box-shadow:inset 0 0 160px 40px rgba(140,0,255,.55)}100%{box-shadow:inset 0 0 0 0 rgba(140,0,255,0)}}
.cx-phonk-t{position:absolute;left:50%;top:8vh;transform:translateX(-50%);font:400 70px Anton;color:#fff;letter-spacing:14px;text-shadow:0 0 20px #a0f,4px 4px 0 #000}
.cx-phonk-v{position:absolute;left:0;right:0;top:21vh;text-align:center;font:400 26px Anton;color:#e9d5ff;letter-spacing:3px;text-shadow:2px 2px 0 #000}
.cx-vol{position:absolute;left:50%;top:40%;transform:translate(-50%,-50%);font:400 80px Anton;color:#f00;-webkit-text-stroke:3px #fff;animation:cxShake .08s infinite}
.cx-cc{display:flex;justify-content:center;align-items:flex-end;padding-bottom:11vh}
.cx-cc-t{background:#000;color:#fff;font:500 22px 'Courier Prime',monospace;padding:4px 14px}

/* ---------- Rechnung ---------- */
.cx-bill{display:flex;align-items:center;justify-content:center}
.cx-bill-doc{position:relative;width:420px;background:#fbfaf3;color:#222;padding:24px 28px;font:15px 'Courier Prime',monospace;box-shadow:0 20px 60px rgba(0,0,0,.6);transform:rotate(2deg);animation:cxPop .3s}
.cx-bill-h{font-weight:700;border-bottom:2px solid #222;padding-bottom:8px}.cx-bill-to{margin:12px 0}
.cx-bill-doc table{width:100%;border-collapse:collapse}.cx-bill-doc td{padding:4px 0;border-bottom:1px dotted #999}.cx-bill-doc td:last-child{text-align:right}.cx-bill-doc tr.sum td{font-weight:700;border-bottom:3px double #222}
.cx-bill-f{font-size:12px;margin-top:12px}
.cx-bill-stamp{position:absolute;right:20px;top:60px;border:5px solid #c62828;color:#c62828;font:400 40px Anton;padding:0 12px;transform:rotate(-16deg);opacity:.85}

/* ---------- graues Konfetti ---------- */
.cx-grey-c{position:absolute;left:50%;top:-20px;width:14px;height:8px;background:#888;animation:cxGrey 4s ease-in forwards}
@keyframes cxGrey{to{top:80vh;transform:rotate(720deg) translateX(40px)}}

/* ---------- Sigma-Beiwerk ---------- */
.cx-sigma{--zk:1}
.cx-sig-grain{position:absolute;inset:-50%;background-image:repeating-radial-gradient(circle at 17% 32%,rgba(255,255,255,.07) 0 1px,transparent 1px 3px),repeating-radial-gradient(circle at 77% 62%,rgba(0,0,0,.12) 0 1px,transparent 1px 4px);animation:cxGrain .15s steps(3) infinite;mix-blend-mode:overlay}
@keyframes cxGrain{33%{transform:translate(3%,-2%)}66%{transform:translate(-2%,3%)}}
.cx-sig-impact{position:absolute;left:0;right:0;bottom:12vh;text-align:center;font:400 46px Anton,Impact,sans-serif;color:#fff;-webkit-text-stroke:2px #000;letter-spacing:1px;text-transform:uppercase;padding:0 4vw;opacity:0}
.cx-sigma.k0 .cx-sig-impact{opacity:1;transform:scale(var(--zk))}
.cx-sig-minus{position:absolute;left:0;right:0;top:20vh;text-align:center;font:400 90px Anton;color:#ff2d2d;-webkit-text-stroke:3px #000}

/* ---------- Werbung ---------- */
.cx-ad{background:#000}
@media (max-height:760px){.cx-ad .ad-spot{zoom:.8}}
.ad-spot{position:absolute;inset:0;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:7vh;font-family:Poppins,sans-serif;color:#fff}
.ad-tag{position:absolute;left:16px;top:14px;background:#ffd400;color:#000;font:700 13px Barlow;padding:2px 8px;letter-spacing:1px}
.ad-time{position:absolute;left:96px;top:14px;font:700 14px Barlow;background:rgba(0,0,0,.55);padding:2px 8px}
.ad-skip{position:absolute;right:0;bottom:36vh;z-index:2;background:rgba(0,0,0,.75);color:#fff;font:600 16px Poppins;padding:10px 18px;border:1px solid rgba(255,255,255,.4);border-right:0}
.ad-x{position:absolute;width:12px;height:12px;line-height:12px;font-size:9px;text-align:center;color:rgba(255,255,255,.75);cursor:pointer;pointer-events:auto;transition:left .25s,top .25s,transform .2s;z-index:3}
.ad-prog{position:absolute;left:0;right:0;bottom:0;height:5px;background:rgba(255,255,255,.25)}.ad-prog i{display:block;height:100%;background:#ffd400;width:0}
.ad-small{position:absolute;left:0;right:0;bottom:12px;text-align:center;font:500 11px Barlow;opacity:.85;padding:0 120px;color:inherit}
.ad-brand{font:400 52px Anton,Impact,sans-serif;letter-spacing:2px;text-transform:uppercase;text-shadow:3px 3px 0 rgba(0,0,0,.35)}
.ad-claim{font:600 30px Poppins;margin-top:6px;text-align:center}
.ad-hero{position:relative;font-size:118px;line-height:1;margin:6px 0;animation:cxFloat 2.4s ease-in-out infinite}
.ad-hero i{font-style:normal}
/* stock */
.ad-stock{background:radial-gradient(circle at 50% 45%,#fff3b0,#f3a712 55%,#7a3e00)}
.ad-stock.ad-t-pink{background:radial-gradient(circle at 50% 45%,#fff0f7,#ff7aa8 55%,#7a1040)}
.ad-stock.ad-t-billig{background:linear-gradient(135deg,#ffde00 0 50%,#e2001a 50%);color:#000}
.ad-stock.ad-t-milk{background:radial-gradient(circle at 50% 45%,#fffef8,#e9d9a8 55%,#b8902e);color:#4a3400}
.ad-burst{position:absolute;left:50%;top:45%;width:140vmax;height:140vmax;margin:-70vmax;background:repeating-conic-gradient(rgba(255,255,255,.22) 0 8deg,transparent 8deg 16deg);animation:cxSpin 20s linear infinite}
.ad-price{position:absolute;right:7vw;top:9vh;width:190px;height:190px;display:flex;align-items:center;justify-content:center;text-align:center;background:#e2001a;color:#fff;font:400 30px/1.05 Anton,Impact;clip-path:polygon(50% 0,61% 15%,79% 6%,80% 25%,98% 28%,88% 45%,100% 60%,82% 68%,85% 87%,66% 84%,55% 100%,44% 86%,26% 95%,22% 77%,3% 72%,13% 56%,0 40%,18% 30%,15% 12%,34% 15%);transform:rotate(12deg);animation:cxPop .5s,cxShake 1.2s infinite}
.ad-price span{padding:0 34px;font-size:26px}
.ad-mimi{width:200px;height:200px}.ad-hearts{font-size:44px}
.ad-pigeon{display:inline-block;position:relative}.ad-pigeon .robe{position:absolute;left:30%;top:55%;font-size:60px}.ad-grains{font-size:40px;letter-spacing:12px;color:#7a4a00}
.ad-close{font-size:220px;letter-spacing:-30px;filter:drop-shadow(0 0 2px #000)}.ad-card{position:absolute;left:-180px;bottom:-10px;background:#fff;color:#e2001a;border:4px solid #000;font:400 26px/1 Anton;padding:10px 14px;transform:rotate(-10deg)}
.ad-milk{font-size:220px;filter:drop-shadow(0 0 40px #fff6c0);animation:cxSpinY 3s linear infinite}@keyframes cxSpinY{to{transform:rotateY(360deg)}}
/* charity */
.ad-charity{background:#111;color:#ddd;filter:grayscale(1) contrast(1.1)}
.ad-charity .ad-claim{font:italic 300 28px Lora,serif}.ad-charity .ad-brand{font:600 22px Lora,serif;letter-spacing:4px;margin-top:20px;text-shadow:none}
.ad-donate{margin-top:14px;font:400 18px Poppins;text-align:center;opacity:.85}
.ad-sadpk{position:relative;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle at 45% 40%,#ccc,#888 60%,#444)}
.ad-sadpk .e{position:absolute;top:36%;width:16%;height:16%;border-radius:50%;background:#fff}.ad-sadpk .e.l{left:26%}.ad-sadpk .e.r{right:26%}
.ad-sadpk .m{position:absolute;left:38%;top:62%;width:24%;height:10%;border-top:5px solid #222;border-radius:50%}
.ad-sadpk .tear{position:absolute;left:24%;top:52%;font-size:34px;animation:cxTear 1.4s infinite}@keyframes cxTear{to{transform:translateY(80px);opacity:0}}
/* testimonial */
.ad-testimonial{background:linear-gradient(#0047ab,#002a66);padding-top:44px}
.ad-testimonial .ad-brand{color:#ffd400;font-size:58px;-webkit-text-stroke:2px #000}
.ad-split{display:flex;align-items:center;gap:28px;margin-top:12px}
.ad-b,.ad-a{width:220px;background:#fff;color:#000;text-align:center;padding:10px;border:4px solid #000;transform:rotate(-2deg)}.ad-a{transform:rotate(2deg);background:#ffef9c}
.ad-b small,.ad-a small{font:700 13px Barlow;letter-spacing:3px}.ad-face{font-size:62px;line-height:1.1}.ad-b b,.ad-a b{font:400 22px Anton}
.ad-arrow{font-size:70px;color:#ffd400}
.ad-testimonial .ad-hero{position:absolute;left:4vw;top:30vh;font-size:110px}
.ad-phone{margin-top:14px;background:#e2001a;padding:8px 24px;font:600 24px Barlow;animation:cxBlink .8s infinite}
.ad-stamp{position:absolute;right:6vw;top:18vh;border:5px solid #ffd400;color:#ffd400;font:400 30px Anton;padding:4px 12px;transform:rotate(14deg)}
.ad-kevin{position:relative}.ad-kevin .piano{position:absolute;left:0;top:-200px;animation:cxPiano 3.5s ease-in infinite}@keyframes cxPiano{0%,60%{top:-260px}75%,100%{top:0}}
.ad-horst i{font-size:40px;display:block;margin-top:-10px;letter-spacing:-8px}
/* event */
.ad-event{background:radial-gradient(ellipse at 50% 120%,#ff2d95,#3a0050 50%,#05000d)}
.ad-event .ad-brand{font-size:76px;color:#fff;text-shadow:0 0 10px #f0f,0 0 30px #f0f,0 0 60px #0ff;-webkit-text-stroke:0}
.ad-event .ad-claim{color:#0ff;text-shadow:0 0 12px #0ff}
.ad-lights{position:absolute;inset:0;background:conic-gradient(from 200deg at 20% 110%,transparent 0 10deg,rgba(255,255,255,.18) 10deg 16deg,transparent 16deg),conic-gradient(from 130deg at 80% 110%,transparent 0 10deg,rgba(0,255,255,.18) 10deg 16deg,transparent 16deg);animation:cxBlink 1.6s infinite}
.ad-dates{display:flex;gap:14px;margin-top:16px}.ad-dates span{border:2px solid #f0f;padding:6px 14px;font:600 18px Barlow;color:#fff;box-shadow:0 0 12px #f0f}
.ad-mw{position:relative;width:230px;height:140px;margin:0 auto;background:linear-gradient(#e8e8e8,#bdbdbd);border-radius:10px;border:4px solid #444;box-shadow:0 0 30px #f0f}
.ad-mw .win{position:absolute;left:12px;top:14px;width:140px;height:104px;border-radius:6px;background:radial-gradient(#ffd27a,#c96d00 70%,#3a1d00);box-shadow:inset 0 0 18px #000}
.ad-mw .pan{position:absolute;right:12px;top:14px;width:50px;height:104px;background:#333;border-radius:4px;font:400 16px VT323,monospace;color:#3f3;text-align:center;padding-top:6px}
.ad-mw i{position:absolute;top:-70px;font-size:64px}.ad-mw i.a{left:-30px}.ad-mw i.b{right:-30px}.ad-crt i{position:absolute;left:50%;top:38%;transform:translateX(-50%);font:400 18px VT323,monospace;color:#0f0;font-style:normal}
.ad-event.ad-t-bau{background:repeating-linear-gradient(45deg,#ffd400 0 40px,#111 40px 80px)}
.ad-event.ad-t-bau .ad-brand{background:#111;padding:4px 20px;text-shadow:none;color:#ffd400}.ad-event.ad-t-bau .ad-claim{background:#111;color:#fff;padding:4px 14px;text-shadow:none}
.ad-event.ad-t-bau .ad-dates span{background:#111;border-color:#ffd400;box-shadow:none}
.ad-bau i{font-size:80px}
/* kurs */
.ad-kurs{background:#5a3a22}
.ad-board{width:min(720px,70vw);height:240px;background:#1f3d2b;border:16px solid #8a5a2b;box-shadow:inset 0 0 40px rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center}
.ad-chalk{font:400 54px Caveat,cursive;color:#f1f1e6;text-align:center;text-shadow:0 0 2px #fff;transform:rotate(-2deg)}
.ad-kurs .ad-hero{font-size:120px}.ad-hamster i{font-size:60px;position:relative;left:-90px;top:-20px}
.ad-kurs .ad-brand{font-size:40px}.ad-kurs .ad-claim{font-size:20px;opacity:.9}

/* ---------- Abstimmung ---------- */
.cx-vote{display:flex;justify-content:flex-start;align-items:flex-start;padding:84px 0 0 18px}
.cx-vote-box{width:400px;background:rgba(18,10,30,.94);border:2px solid #9146ff;border-radius:14px;padding:14px 16px;color:#fff;box-shadow:0 10px 40px rgba(145,70,255,.45);animation:cxPop .35s}
.cx-vote-h{display:flex;gap:10px;align-items:center;font:700 13px Barlow;letter-spacing:2px;color:#c9a7ff}.cx-vote-h .live{color:#ff3b3b;animation:cxBlink 1s infinite}.cx-vote-n{margin-left:auto;color:#fff;letter-spacing:0}
.cx-vote-q{font:400 30px/1.1 Anton,Impact,sans-serif;margin:8px 0 10px}
.cx-vote-o{position:relative;height:38px;margin:6px 0;border-radius:8px;background:rgba(255,255,255,.08);overflow:hidden;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font:600 17px Poppins}
.cx-vote-fill{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#9146ff,#ff4f8b);transition:width .12s linear;z-index:0}
.cx-vote-l,.cx-vote-p{position:relative;z-index:1}
.cx-vote-o.win{outline:3px solid #ffd400;animation:cxWin .5s}
@keyframes cxWin{50%{transform:scale(1.06)}}.cx-vote-o.win .cx-vote-fill{background:linear-gradient(90deg,#ffb300,#ffd400)}.cx-vote-o.win .cx-vote-l::after{content:"  ✔ GEWINNT"}
.cx-vote-o.lose{opacity:.55}
.cx-vote-feed{min-height:86px;margin-top:8px;font:500 13px Poppins;border-top:1px solid rgba(255,255,255,.15);padding-top:6px}.cx-vote-feed div{margin:2px 0;animation:cxPop .2s}.cx-vote-feed b{color:#c9a7ff}
.cx-vote-t{height:4px;background:rgba(255,255,255,.15);margin-top:6px}.cx-vote-t i{display:block;height:100%;background:#9146ff}
.cx-vote-hint{font:500 12px Poppins;opacity:.8;margin-top:6px}.cx-vote-hint b{color:#ffd400;font-size:15px}

/* ---------- Abstimmungs-Extras ---------- */
.cx-sigmafilter .cx-small-t{position:absolute;left:50%;bottom:4vh;transform:translateX(-50%)}
.cx-stare-v{position:absolute;inset:0;box-shadow:inset 0 0 200px 120px rgba(40,0,0,.85);animation:cxBlink .8s infinite}
.cx-doorview{display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6)}
.cx-dv-frame{width:46vh;height:76vh;border:22px solid #6b4a2b;border-bottom:0;box-shadow:0 0 0 6px #3a2614,0 30px 80px #000;overflow:hidden;animation:cxPop .3s}
.cx-dv-in{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px}
.cx-dv-markt .cx-dv-in{background:repeating-linear-gradient(90deg,#f5f5f0 0 40px,#ffde00 40px 46px,#e2001a 46px 60px,#f5f5f0 60px 120px);color:#000}
.cx-dv-amt .cx-dv-in{background:linear-gradient(#cfd6d3,#9aa5a0);color:#222}
.cx-dv-himmel .cx-dv-in{background:radial-gradient(circle at 50% 30%,#fff,#bfe3ff 60%,#8ac6ff);color:#2a3b66}
.cx-dv-t{font:400 30px Anton;background:rgba(255,255,255,.8);padding:6px 10px}.cx-dv-q{font:italic 500 18px Poppins;margin-top:12px;background:rgba(255,255,255,.8);padding:4px 8px}

/* ---------- Köder-Ersatz ---------- */
.cx-k-banner{position:absolute;left:0;right:0;top:58%;text-align:center;font:600 18px Poppins;color:#fff;text-shadow:0 2px 4px #000}
.cx-k-run{position:absolute;left:0;right:0;bottom:0;height:38%;overflow:hidden;border-top:4px solid #fff}
.cx-k-sky{position:absolute;inset:0;background:linear-gradient(#3b1d6e,#ff6fa3 60%,#ffb36b)}
.cx-k-guy{position:absolute;left:22%;bottom:18%;font-size:70px;transform:scaleX(-1);animation:cxFloat .35s infinite}
.cx-k-train{position:absolute;bottom:8%;font-size:90px;white-space:nowrap;animation:cxTrain 3s linear infinite}@keyframes cxTrain{from{left:100%}to{left:-60%}}

/* ---------- Debug-Menü ---------- */
.cx-dbg{position:fixed;right:10px;top:10px;bottom:10px;width:360px;z-index:200;background:rgba(14,10,20,.95);color:#eee;font:12px/1.35 Barlow,system-ui;border:1px solid #9146ff;border-radius:10px;display:flex;flex-direction:column;pointer-events:auto}
.cx-dbg h3{margin:0;padding:8px 10px;font:700 14px Barlow;background:#9146ff;border-radius:9px 9px 0 0;display:flex;justify-content:space-between}
.cx-dbg .body{overflow:auto;padding:6px 10px;flex:1}
.cx-dbg .grp{margin:8px 0 3px;color:#c9a7ff;font-weight:700;letter-spacing:1px}
.cx-dbg button{background:#2a2238;color:#fff;border:1px solid #4d3a70;border-radius:5px;margin:2px;padding:3px 6px;font:12px Barlow;cursor:pointer}.cx-dbg button:hover{background:#9146ff}
.cx-dbg button.harm{border-color:#2e8b57}.cx-dbg pre{white-space:pre-wrap;font:11px/1.3 monospace;color:#aef;margin:4px 0}
.cx-stats{position:fixed;left:10px;bottom:10px;z-index:150;background:rgba(0,0,0,.75);color:#aef;font:11px/1.3 monospace;padding:6px 8px;border-radius:6px;white-space:pre;pointer-events:none}
`;function i(){if(document.getElementById("cx-style"))return;const t=document.createElement("style");t.id="cx-style",t.textContent=a,document.head.appendChild(t);try{for(const o of["400 20px Anton","500 20px Poppins","700 20px Poppins","400 20px Caveat","400 20px Lora","400 20px VT323","600 20px Barlow",'400 20px "Courier Prime"'])document.fonts.load(o)}catch{}}export{i as injectStyle};
