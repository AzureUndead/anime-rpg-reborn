import {describe,expect,it} from "vitest";
import {act,createBattle,currentHero,DEFAULT_CLASS_IDS,type BattleState,type HeroId} from "../src/engine/battle";
import {GEAR,NODES} from "../src/engine/campaign";

type Result={node:string;strategy:string;phase:string;turns:number;remainingHp:number;maxHp:number;defeated:number;waves:number};
const PARTY:HeroId[]=["warrior","mage","healer"];
function chooseEnemy(s:BattleState){
 const enemies=s.units.filter(u=>u.side==="enemies"&&u.alive);
 return enemies.sort((a,b)=>{
  const priority=(u:typeof a)=>u.role==="support"?0:u.role==="caster"?1:2;
  return priority(a)-priority(b)||a.hp-b.hp;
 })[0]!;
}
function simulate(node:string,strategy:"basic"|"tactical"):Result{
 const s=createBattle(PARTY,node,DEFAULT_CLASS_IDS);
 const nodeIndex=NODES.find(n=>n.encounter===node)?.index??1;
 if(strategy==="tactical"&&nodeIndex>=5){const stars=nodeIndex>=14?3:nodeIndex>=11?2:1;for(const id of PARTY){const weapon=GEAR.find(g=>g.slot==="weapon"&&g.heroineId===id)!;const unit=s.units.find(u=>u.id===id)!;unit.attack+=((weapon.attack??0)*stars);if(nodeIndex>=8){const accessory=GEAR.filter(g=>g.slot==="offhand"&&(NODES.find(n=>n.id===g.workshopNode)?.index??99)<=nodeIndex).sort((a,b)=>(b.defense??0)-(a.defense??0))[0]!;unit.defense+=(accessory.defense??0)*stars;unit.maxHp+=(accessory.health??0)*stars;unit.hp=unit.maxHp;}}s.initialHp=s.party.reduce((n,id)=>n+s.units.find(u=>u.id===id)!.maxHp,0);}
 let guard=0;
 while(s.phase!=="victory"&&s.phase!=="defeat"&&guard++<180){
  const heroId=currentHero(s);
  if(!heroId)throw new Error("No active heroine while battle is in progress");
  const hero=s.units.find(u=>u.id===heroId)!;
  const enemies=s.units.filter(u=>u.side==="enemies"&&u.alive);
  const target=chooseEnemy(s);
  if(strategy==="basic"){act(s,heroId,"attack",target.id);continue;}
  if(heroId==="healer"&&hero.skillCooldown===0){
   const ally=s.units.filter(u=>u.side==="heroes"&&u.alive).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]!;
   if(ally.hp/ally.maxHp<.78){act(s,heroId,"skill",ally.id);continue;}
  }
  if(heroId==="warrior"&&hero.skillCooldown===0){
   const ally=s.units.filter(u=>u.side==="heroes"&&u.alive).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0]!;
   if(ally.hp/ally.maxHp<.72){act(s,heroId,"skill",ally.id);continue;}
  }
  if(heroId==="mage"&&hero.skillCooldown===0){act(s,heroId,"skill",target.id);continue;}
  if(s.rage>=100&&heroId==="mage"){act(s,heroId,"rage",target.id);continue;}
  act(s,heroId,"attack",target.id);
 }
 if(guard>=180)throw new Error(`Simulation timed out at ${node} (${strategy})`);
 const heroes=s.units.filter(u=>u.side==="heroes");
 return {node,strategy,phase:s.phase,turns:s.turn,remainingHp:heroes.reduce((n,u)=>n+u.hp,0),maxHp:heroes.reduce((n,u)=>n+u.maxHp,0),defeated:s.defeated,waves:s.waveCount};
}
describe("terminal battle balance simulator",()=>{
 it("runs basic-attack and tactical baselines through every campaign encounter",()=>{
  const results:Result[]=[];
  for(const node of NODES){
   results.push(simulate(node.encounter,"basic"));
   results.push(simulate(node.encounter,"tactical"));
  }
  console.info("\\nBATTLE BALANCE REPORT\\n"+JSON.stringify(results,null,2));
  expect(results).toHaveLength(NODES.length*2);
  expect(results.every(r=>r.turns>0&&r.defeated>0)).toBe(true);
  const tactical=results.filter(r=>r.strategy==="tactical");
  const basic=results.filter(r=>r.strategy==="basic");
  expect(tactical.every(r=>r.phase==="victory")).toBe(true);
  expect(basic.filter(r=>r.phase==="defeat").length).toBeGreaterThanOrEqual(8);expect(basic.find(r=>r.node==="forest-path")!.phase).toBe("victory");expect(basic.find(r=>r.node==="rift-heart")!.phase).toBe("defeat");
  for(let i=0;i<NODES.length;i++){
   expect(tactical[i]!.remainingHp).toBeGreaterThan(basic[i]!.remainingHp);
  }
 });
});
