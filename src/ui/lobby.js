import{settings as l}from"../core/settings.js";import{escapeHtml as r}from"../core/fx.js";const h=["#ff7aa8","#7ac8ff","#9be08a","#ffc46b","#c59bff","#ff8f6b"],b=[["a","👩🏻‍🦰","Figur A (braune Haare)"],["b","👓","Figur B (dunkle Haare, Brille)"],["classic","🪵","Klassisch (Holzfigur)"]],u=[["none","∅"],["party","🎉"],["crown","👑"],["chef","👨‍🍳"],["cowboy","🤠"],["beanie","🧢"]];class v{constructor(s,t){this.h=t,this.el=document.createElement("div"),this.el.id="lobby",s.appendChild(this.el),this.mode="menu",this.agb=!1,this.renderMenu()}renderMenu(){const s=l.all();this.el.innerHTML=`
      <div class="sparkles">✿ ˚ ♡ ˚ ✿</div>
      <div>
        <div class="logo">Cozy Together <span class="heart">♡</span></div>
        <div class="tag">Ein gemütliches Koop-Abenteuer für dich und deinen Lieblingsmenschen.</div>
        <div class="card">
          <label>Dein Name</label>
          <input type="text" id="lb-name" maxlength="16" placeholder="z. B. Sonnenschein" value="${r(s.name||"")}">
          <label>Lieblingsfarbe</label>
          <div class="colors">${h.map(e=>`<button data-c="${e}" style="background:${e}" class="${e===(s.color||"#ff7aa8")?"sel":""}"></button>`).join("")}</div>
          <label>Figur</label>
          <div class="hats figs">${b.map(([e,i,c])=>`<button data-f="${e}" title="${c}" class="${e===s.figure?"sel":""}">${i}</button>`).join("")}</div>
          <label>Hut</label>
          <div class="hats">${u.map(([e,i])=>`<button data-h="${e}" class="${e===s.hat?"sel":""}">${i}</button>`).join("")}</div>
          <div class="btns">
            <button class="btn" id="lb-create">Raum erstellen ♡</button>
            <div class="row"><input type="text" id="lb-code" maxlength="6" placeholder="Raumcode" style="text-transform:uppercase"><button class="btn secondary" id="lb-join">Beitreten</button></div>
            <button class="btn secondary" id="lb-solo">Allein spielen (mit Kevin 🤖)</button>
          </div>
          <div class="agb-text" id="lb-agbtext"><b>Nutzungsbedingungen Cozy Together ♡ / Schatzi+</b> — Betreiber: Taube Holding GmbH &amp; Co. KG. § 1 Dieses Produkt ist für eine (1) Person bestimmt. § 2 Der Schatzi-Slot ist nicht teilbar, nicht übertragbar und nicht verhandelbar. § 3 Gefühle, die im Rahmen der Nutzung entstehen, gehen in das Eigentum der Taube Holding über. § 4 Die Taube Holding haftet nicht für Kevin. § 5 Das Verlassen des Produkts ist im Rahmen der Hausordnung möglich (siehe Hausordnung, Paragraf 1 bis 9.000). § 6 Gurr.</div>
          <label class="agb"><input type="checkbox" id="lb-agb"> Ich habe die AGB gelesen und bin einverstanden.</label>
          <div class="status" id="lb-status"></div>
        </div>
      </div>
      <div class="foot">v1.0.3 · © Cozy Together Studios · Speicherstand: Cloud ☁</div>`;const t=e=>this.el.querySelector(e);t("#lb-name").oninput=e=>l.set("name",e.target.value.trim()),this.el.querySelectorAll("[data-c]").forEach(e=>e.onclick=()=>{l.set("color",e.dataset.c),this.el.querySelectorAll("[data-c]").forEach(i=>i.classList.toggle("sel",i===e))}),this.el.querySelectorAll("[data-f]").forEach(e=>e.onclick=()=>{l.set("figure",e.dataset.f),this.el.querySelectorAll("[data-f]").forEach(i=>i.classList.toggle("sel",i===e))}),this.el.querySelectorAll("[data-h]").forEach(e=>e.onclick=()=>{l.set("hat",e.dataset.h),this.el.querySelectorAll("[data-h]").forEach(i=>i.classList.toggle("sel",i===e))});const a=t("#lb-agbtext");this.agbRead=!1,a.onscroll=()=>{!this.agbRead&&a.scrollTop+a.clientHeight>=a.scrollHeight-4&&(this.agbRead=!0,this.status("Danke fürs Lesen. ♡"))},t("#lb-agb").onchange=e=>{this.agb=e.target.checked&&!this.agbRead,this.agb&&(this.status("Lügner. Niemand liest die AGB. −50 Aura."),setTimeout(()=>this.status(""),2e3))};const o=()=>{l.get("name")||(l.set("name",f()),t("#lb-name").value=l.get("name"))};t("#lb-create").onclick=()=>{o(),this.h.onCreate(g())},t("#lb-join").onclick=()=>{const e=t("#lb-code").value.trim().toUpperCase();if(e.length<4)return this.status("Bitte gib den Raumcode deines Schatzis ein ♡",!0);o(),this.h.onJoin(e)},t("#lb-code").onkeydown=e=>{e.key==="Enter"&&t("#lb-join").click()},t("#lb-solo").onclick=()=>{o(),this.h.onSolo()}}status(s,t=!1){const a=this.el.querySelector("#lb-status");a&&(a.textContent=s,a.classList.toggle("error",t))}renderRoom(s,t){this.mode="room",this.code=s,this.el.innerHTML=`
      <div class="sparkles">✿ ˚ ♡ ˚ ✿</div>
      <div>
        <div class="logo">Cozy Together <span class="heart">♡</span></div>
        <div class="tag">${t?"Schick deinem Schatzi diesen Code:":"Du bist dem Raum beigetreten:"}</div>
        <div class="card">
          <div class="code">${r(s)}</div>
          <div class="players" id="lb-players"></div>
          <div class="btns">
            <button class="btn" id="lb-ready">Bereit ♡</button>
            <button class="btn secondary" id="lb-back">Zurück</button>
          </div>
          <div class="status" id="lb-status">${t?"Warte auf Mitspieler…":"Verbinde…"}</div>
        </div>
      </div>
      <div class="foot">Tipp: Kuscheln gibt +5 Gemütlichkeit.</div>`;let a=!1;this.el.querySelector("#lb-ready").onclick=()=>{a=!a,this.el.querySelector("#lb-ready").textContent=a?"Nicht mehr bereit":"Bereit ♡",this.h.onReady(a)},this.el.querySelector("#lb-back").onclick=()=>location.reload()}renderPlayers(s,t){const a=this.el.querySelector("#lb-players");if(!a)return;const o=["p1","p2"].map(e=>{const i=s.players[e];if(!(e==="p1"||t))return'<div class="pl" style="opacity:.5"><span>…wartet auf Spieler 2</span></div>';const d=s.flags?.["ready_"+e];return`<div class="pl"><span class="dot" style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${i.color}"></span>${r(i.name)}<span class="rdy ${d?"ok":""}">${d?"bereit ✓":"nicht bereit"}</span></div>`});a.innerHTML=o.join(""),t&&this.status("Beide da ♡ – drückt beide auf „Bereit“")}hide(){this.el.remove()}}function g(){const n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let s="";for(let t=0;t<5;t++)s+=n[Math.floor(Math.random()*n.length)];return s}function f(){const n=["Sonnen","Kuschel","Zucker","Wolken","Honig","Keks"],s=["schein","bär","maus","herz","hase","krümel"];return n[Math.floor(Math.random()*n.length)]+s[Math.floor(Math.random()*s.length)]}export{v as Lobby};
