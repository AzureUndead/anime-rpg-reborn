import {act,createBattle,currentHero,enemyIntent,HEROES,type BattleState,type HeroAction,type HeroId} from "../engine/battle";
const enemyArt:Record<string,string>={wolf:"🐺",shaman:"🪄"};
const roleArt:Record<HeroId,string>={warrior:"⚔",mage:"✦",healer:"✚",rogue:"➶",beast:"♛"};
export function startBattleDemo(root:HTMLElement){
 let selected:HeroId[]=["warrior","mage","healer"];let state:BattleState|null=null;let action:HeroAction="attack";let targetId="wolf";
 const el=(tag:string,cls="",html="")=>{const n=document.createElement(tag);n.className=cls;n.innerHTML=html;return n};
 function start(){state=createBattle(selected);action="attack";targetId="wolf";render();}
 function renderSetup(){
  const shell=el("main","game-shell");shell.innerHTML=`
   <header class="topbar"><div class="brand-mark">✦</div><div><div class="eyebrow">ESTERION · CHAPTER 01</div><h1>Тропа у старого леса</h1></div><div class="top-meta">ПРОЛОГ <span>01 / 06</span></div></header>
   <section class="setup-hero"><div class="setup-copy"><div class="eyebrow gold">ПЕРВОЕ СРАЖЕНИЕ</div><h2>Соберите отряд</h2><p>Выберите трёх героинь. В бою каждая действует один раз за раунд: атакует или использует своё умение. Подготовка и порядок действий решают исход.</p><div class="party-count"><b>${selected.length} / 3</b><span>героини в отряде</span></div><button class="primary-button" id="start" ${selected.length!==3?"disabled":""}>Вступить в бой <span>→</span></button></div><div class="setup-note"><span>ЗАДАЧА</span><b>Победите порчёного волка и лесного шамана</b><small>Шаман усиливает стаю. Сначала решите, кого опаснее оставить в живых.</small></div></section>
   <section class="roster-head"><div><div class="eyebrow">ВАША КОМАНДА</div><h3>Героини Эстериона</h3></div><span>Нажмите на карточку, чтобы добавить или убрать героиню</span></section>
   <section class="roster-grid"></section><footer class="footer-line">ДЕМО БОЕВОЙ СИСТЕМЫ · БАЛАНС И ЧИСЛА ВРЕМЕННЫЕ</footer>`;
  const grid=shell.querySelector(".roster-grid")!;
  for(const h of HEROES){const card=el("button",`hero-pick ${selected.includes(h.id)?"chosen":""}`,`<div class="hero-art ${h.id}"><span>${roleArt[h.id as HeroId]}</span></div><div class="hero-info"><div class="hero-role">${h.role}</div><b>${h.name}</b><p>${h.tagline}</p><small>HP ${h.hp} · ATK ${h.attack}</small></div><i>${selected.includes(h.id)?"✓":"＋"}</i>`);card.onclick=()=>{if(selected.includes(h.id))selected=selected.filter(x=>x!==h.id);else if(selected.length<3)selected.push(h.id);renderSetup();};grid.appendChild(card);}
  shell.querySelector<HTMLButtonElement>("#start")!.onclick=start;root.replaceChildren(shell);
 }
 function render(){
  if(!state){renderSetup();return;}
  const s=state;const actorId=currentHero(s);const actor=HEROES.find(h=>h.id===actorId);const enemies=s.units.filter(u=>u.side==="enemies");const heroes=s.party.map(id=>s.units.find(u=>u.id===id)!);
  const shell=el("main","game-shell");shell.innerHTML=`
   <header class="topbar"><div class="brand-mark">✦</div><div><div class="eyebrow">ESTERION · ТРОПА У СТАРОГО ЛЕСА</div><h1>Сражение <span>·</span> Раунд ${s.turn}</h1></div><button class="text-button" id="retreat">Отступить</button></header>
   <section class="battle-stage"><div class="stage-glow"></div><div class="stage-label"><span>✧</span> ЛЕСНАЯ ПРОСЕКА <span>✧</span></div><div class="enemy-row"></div><div class="stage-divider"><span>VS</span></div><div class="hero-row"></div><div class="stage-caption">Выберите действие героини, затем цель</div></section>
   <section class="battle-bottom"><div class="command-panel"><div class="turn-heading"><div><div class="eyebrow">ХОД СОЮЗНИКА</div><h2>${actor?.name??(s.phase==="victory"?"Победа!":s.phase==="defeat"?"Отряд пал":"Ход завершён")}</h2></div><div class="turn-step">${s.phase==="heroes"?(s.acted.length+1)+" / "+heroes.length:"ВРАГИ"}</div></div>
    <div class="action-grid"><button class="action-card ${action==="attack"?"active":""}" id="attack"><span class="action-icon">⚔</span><b>Атака</b><small>Обычный удар</small></button><button class="action-card ${action==="skill"?"active":""}" id="skill" ${!actorId?"disabled":""}><span class="action-icon">✧</span><b>${actor?.skill??"Умение"}</b><small>${actor?.skillText??"Особое умение героини"}</small></button><button class="action-card rage-card ${action==="rage"?"active":""}" id="rage" ${s.rage<100||!actorId?"disabled":""}><span class="action-icon">🔥</span><b>Ярость</b><small>${actor?.rage??"Заполните шкалу ярости"}</small></button></div>
    <div class="rage-line"><div><span>ОБЩАЯ ЯРОСТЬ ОТРЯДА</span><b>${s.rage} / 100</b></div><div class="rage-track"><i style="width:${s.rage}%"></i></div></div>
    <div class="command-footer"><span>${s.phase==="heroes"?(action==="attack"?"Выберите врага для атаки":action==="skill"?"Выберите подходящую цель":"Выберите цель ярости"):"Ход противника"}</span><button class="primary-button" id="confirm" ${!actorId||s.phase!=="heroes"?"disabled":""}>Подтвердить действие <span>→</span></button></div>
   </div><aside class="battle-log"><div class="eyebrow">ХРОНИКА БОЯ</div><div class="log-list">${s.log.map((line,i)=>`<p class="${i===0?"latest":""}">${line}</p>`).join("")}</div></aside></section>
   <footer class="footer-line">ДЕМО БОЕВОЙ СИСТЕМЫ · БАЛАНС И ЧИСЛА ВРЕМЕННЫЕ</footer>`;
  const enemyRow=shell.querySelector(".enemy-row")!;for(const e of enemies){const card=el("button",`unit-card enemy-card ${e.alive?"":"fallen"} ${targetId===e.id?"targeted":""}`,`<div class="unit-portrait enemy-portrait">${enemyArt[e.id]??"☠"}</div><div class="unit-name">${e.name}</div><div class="unit-hp"><i style="width:${100*e.hp/e.maxHp}%"></i></div><small>${e.alive?enemyIntent(s,e):"Повержен"}</small>${e.burnTurns?'<em>ГОРЕНИЕ</em>':""}`);card.onclick=()=>{targetId=e.id;render();};enemyRow.appendChild(card);}
  const heroRow=shell.querySelector(".hero-row")!;for(const h of heroes){const data=HEROES.find(x=>x.id===h.id)!;const card=el("button",`unit-card hero-card ${h.alive?"":"fallen"} ${actorId===h.id?"current":""} ${targetId===h.id?"targeted":""}`,`<div class="unit-portrait hero-portrait ${h.id}"><span>${roleArt[h.id as HeroId]}</span></div><div class="unit-name">${h.name}</div><div class="unit-hp"><i style="width:${100*h.hp/h.maxHp}%"></i></div><small>${h.alive?h.hp+" / "+h.maxHp+" HP":"Повержена"} · ${data.role}</small>${h.guardTurns?'<em>ЗАЩИТА</em>':""}`);card.onclick=()=>{targetId=h.id;render();};heroRow.appendChild(card);}
  shell.querySelector<HTMLButtonElement>("#attack")!.onclick=()=>{action="attack";targetId=enemies.find(e=>e.alive)?.id??"";render();};
  shell.querySelector<HTMLButtonElement>("#skill")!.onclick=()=>{action="skill";targetId=actorId==="warrior"||actorId==="healer"?heroes.find(h=>h.alive&&h.hp<h.maxHp)?.id??actorId:enemies.find(e=>e.alive)?.id??"";render();};
  shell.querySelector<HTMLButtonElement>("#rage")!.onclick=()=>{action="rage";targetId=actorId==="warrior"||actorId==="healer"?heroes.find(h=>h.alive)?.id??"":enemies.find(e=>e.alive)?.id??"";render();};
  shell.querySelector<HTMLButtonElement>("#confirm")!.onclick=()=>{if(!actorId)return;try{act(s,actorId,action,targetId);}catch(err){s.log.unshift(err instanceof Error?err.message:"Невозможно выполнить действие");}action="attack";targetId=s.units.find(u=>u.side==="enemies"&&u.alive)?.id??"";render();};
  shell.querySelector<HTMLButtonElement>("#retreat")!.onclick=()=>{state=null;renderSetup();};
  if(s.phase==="victory"||s.phase==="defeat"){const overlay=el("div","result-overlay",`<div class="result-card"><div class="eyebrow">${s.phase==="victory"?"ПЕРВАЯ ПОБЕДА":"ПОРАЖЕНИЕ"}</div><h2>${s.phase==="victory"?"Тропа очищена":"Отряд отступил"}</h2><p>${s.phase==="victory"?"Героини нашли у поверженного шамана странный осколок эфира. Похоже, это только начало.":"Попробуйте изменить состав отряда и порядок действий."}</p><button class="primary-button" id="again">${s.phase==="victory"?"Сыграть ещё раз":"Повторить бой"} <span>→</span></button></div>`);shell.appendChild(overlay);overlay.querySelector("button")!.onclick=()=>{state=null;renderSetup();};}
  root.replaceChildren(shell);
 }
 renderSetup();
}
