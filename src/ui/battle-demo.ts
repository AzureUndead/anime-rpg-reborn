import {Application,Container,Graphics,Text} from "pixi.js";
import type {AbilityDefinition,CombatState,CombatUnit} from "../engine/types";
import {resolveAction,tickStatuses} from "../engine/combat";
const abilities:Record<string,AbilityDefinition>={
 "warrior-guard":{id:"warrior-guard",name:"Защитная стойка",target:"ally",power:0,status:{id:"guarded",duration:1,magnitude:0}},
 "mage-fire":{id:"mage-fire",name:"Огненный шар",target:"enemy",power:24,status:{id:"burning",duration:2,magnitude:5}},
 "healer-light":{id:"healer-light",name:"Исцеление",target:"ally",power:0,healing:30,rageGain:5}
};
function initial():CombatState{
 const make=(id:string,name:string,side:"heroes"|"enemies",hp:number,attack:number,defense:number):CombatUnit=>({id,name,side,stats:{maxHp:hp,attack,defense,speed:10},hp,statuses:[],alive:true});
 return {units:[make("warrior","Воин","heroes",140,22,12),make("mage","Маг","heroes",90,30,4),make("healer","Целительница","heroes",115,16,8),make("wolf","Заражённый волк","enemies",95,18,5),make("goblin","Лесной гоблин","enemies",75,15,3)],rage:{current:25,maximum:100},turnNumber:1,activeHeroIndex:0,phase:"heroes",log:["Бой начался. Выберите действие героини."]};
}
const icons:Record<string,string>={warrior:"⚔️",mage:"🔮",healer:"✨",wolf:"🐺",goblin:"👺"};
export async function startBattleDemo(root:HTMLElement){
 const app=new Application();await app.init({background:"#171923",antialias:true,resizeTo:root,resolution:Math.min(devicePixelRatio||1,2),autoDensity:true});
 const shell=document.createElement("section");shell.className="app-shell";const layout=document.createElement("div");layout.className="battle-layout";const canvas=document.createElement("div");canvas.className="panel battle-canvas";canvas.appendChild(app.canvas);layout.appendChild(canvas);const controls=document.createElement("div");controls.className="panel side-panel";layout.appendChild(controls);shell.appendChild(layout);root.replaceChildren(shell);
 const world=new Container();app.stage.addChild(world);let state=initial();let mode:"attack"|"ability"="attack";let targetId="wolf";let actorIndex=0;
 function renderScene(){
  world.removeChildren();const w=app.screen.width,h=app.screen.height;
  world.addChild(new Graphics().rect(0,0,w,h).fill({color:0x25283a}).rect(0,h*.59,w,h*.41).fill({color:0x171923}).circle(w*.5,h*.22,Math.min(w,h)*.13).fill({color:0x665b7e,alpha:.15}));
  const draw=(items:CombatUnit[],y:number)=>{const gap=w/(items.length+1);items.forEach((u,i)=>{const x=gap*(i+1),sel=u.id===targetId;world.addChild(new Graphics().circle(x,y,36+(sel?5:0)).fill({color:u.alive?(u.side==="heroes"?0xd7b5ff:0xc98b82):0x55515f,alpha:.2}).circle(x,y,36).stroke({color:sel?0xe6c6ff:0xaaa2b8,width:sel?3:1}));const t=new Text({text:icons[u.id]??"◆",style:{fontSize:35}});t.anchor.set(.5);t.position.set(x,y);world.addChild(t);const n=new Text({text:u.name,style:{fill:"#f0eefa",fontSize:12,fontWeight:"bold"}});n.anchor.set(.5,0);n.position.set(x,y+42);world.addChild(n);world.addChild(new Graphics().roundRect(x-45,y+61,90,7,4).fill({color:0x484452}).roundRect(x-45,y+61,90*Math.max(0,u.hp/u.stats.maxHp),7,4).fill({color:u.side==="heroes"?0x78b98e:0xce687a}))})};
  draw(state.units.filter(x=>x.side==="enemies"),h*.30);draw(state.units.filter(x=>x.side==="heroes"),h*.77);
 }
 function render(){
  const heroes=state.units.filter(x=>x.side==="heroes"&&x.alive),enemies=state.units.filter(x=>x.side==="enemies"&&x.alive),actor=heroes[Math.min(actorIndex,heroes.length-1)];
  controls.innerHTML=`<div><div class="kicker">Combat prototype · Раунд ${state.turnNumber}</div><div class="panel-heading">${actor?.name??"Бой завершён"}</div></div><div class="muted">Общая Ярость команды</div><div class="rage-track"><div class="rage-fill" style="width:${state.rage.current/state.rage.maximum*100}%"></div></div><div class="muted">${state.rage.current} / ${state.rage.maximum}</div><div class="panel-heading">Действие</div><div class="action-list"><button class="action-button ${mode==="attack"?"active":""}" id="attack">Основная атака</button><button class="action-button ${mode==="ability"?"active":""}" id="ability">Альтернативное действие</button></div><div class="panel-heading">Цель</div><div class="target-list" id="targets"></div><button class="primary" id="confirm" ${!actor||state.phase!=="heroes"?"disabled":""}>Выполнить действие</button><div class="panel-heading">Журнал боя</div><div class="log">${state.log.slice(0,8).map(x=>`<p>${x}</p>`).join("")}</div>`;
  const targetList=controls.querySelector<HTMLDivElement>("#targets")!;for(const u of (mode==="attack"?enemies:heroes)){const b=document.createElement("button");b.className=`target-button ${u.id===targetId?"active":""}`;b.textContent=u.name;b.onclick=()=>{targetId=u.id;render();renderScene()};targetList.appendChild(b)}
  controls.querySelector<HTMLButtonElement>("#attack")!.onclick=()=>{mode="attack";targetId=enemies[0]?.id??"";render();renderScene()};
  controls.querySelector<HTMLButtonElement>("#ability")!.onclick=()=>{mode="ability";targetId=heroes[0]?.id??"";render();renderScene()};
  controls.querySelector<HTMLButtonElement>("#confirm")!.onclick=()=>{
   if(!actor||state.phase!=="heroes")return;
   const abilityId=actor.id==="warrior"?"warrior-guard":actor.id==="mage"?"mage-fire":"healer-light";
   try{
    resolveAction(state,mode==="attack"?{kind:"attack",actorId:actor.id,targetId}:{kind:"ability",actorId:actor.id,targetId,abilityId},{abilities});
    const alive=state.units.filter(x=>x.side==="heroes"&&x.alive);
    if(state.phase==="heroes"&&actorIndex<alive.length-1)actorIndex++;
    else if(state.phase==="heroes"){
     tickStatuses(state);state.phase="enemies";
     for(const e of state.units.filter(x=>x.side==="enemies"&&x.alive)){const t=state.units.find(x=>x.side==="heroes"&&x.alive);if(!t){state.phase="defeat";break}const d=Math.max(1,e.stats.attack-t.stats.defense);t.hp=Math.max(0,t.hp-d);t.alive=t.hp>0;state.log.unshift(`${e.name} атакует ${t.name}: ${d} урона.`)}
     state.turnNumber++;actorIndex=0;if(state.phase!=="defeat")state.phase=state.units.some(x=>x.side==="heroes"&&x.alive)?"heroes":"defeat";
    }
   }catch(e){state.log.unshift(e instanceof Error?e.message:"Ошибка действия")}
   render();renderScene();
  };
 }
 render();renderScene();
}
