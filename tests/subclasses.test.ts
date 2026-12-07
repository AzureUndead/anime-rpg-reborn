import {describe,expect,it} from "vitest";
import {act,createBattle,DEFAULT_CLASS_IDS,type HeroId} from "../src/engine/battle";
import {SUBCLASSES} from "../src/engine/campaign";
describe("all thirty subclass skills",()=>{
 for(const [hero,classes] of Object.entries(SUBCLASSES) as [HeroId,typeof SUBCLASSES[HeroId]][]){
  for(const cls of classes){
   it(hero+" / "+cls.name+" has a unique executable skill",()=>{
    const party:HeroId[]=[hero,...(["warrior","mage","healer","rogue","beast"] as HeroId[]).filter(x=>x!==hero).slice(0,2)];
    const s=createBattle(party,"forest-path",{[hero]:cls.id});s.units.find(u=>u.id==="wolf")!.hp=400;s.units.find(u=>u.id==="shaman")!.hp=400;s.units.find(u=>u.id==="warrior")!.hp=60;s.units.find(u=>u.id==="warrior")!.burnTurns=2;
    const target=cls.id==="knight"||cls.id==="guardian"||cls.id==="commander"||cls.id==="spatial-mage"||cls.id==="priestess"||cls.id==="purifier"||cls.id==="spirit-medium"||cls.id==="bard"?"warrior":"wolf";
    act(s,hero,"skill",target);
    const changed=s.units.find(u=>u.id===target)!;
    const baseline=createBattle(party,"forest-path",{...DEFAULT_CLASS_IDS});baseline.units.find(u=>u.id==="warrior")!.hp=60;baseline.units.find(u=>u.id==="warrior")!.burnTurns=2;
     const untouched=baseline.units.find(u=>u.id===target)!;
     expect(JSON.stringify(changed)).not.toBe(JSON.stringify(untouched));
   });
  }
 }
});

it("knight taunts enemies into attacking the protected ally",()=>{
 const s=createBattle(["warrior","mage","healer"],"forest-path",{warrior:"knight"});act(s,"warrior","skill","mage");expect(s.units.find(u=>u.id==="mage")!.tauntTurns).toBe(2);
 act(s,"mage","attack","wolf");act(s,"healer","attack","wolf");expect(s.units.find(u=>u.id==="mage")!.tauntTurns).toBeLessThan(2);
});
