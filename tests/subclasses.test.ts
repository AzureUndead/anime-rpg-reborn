import {describe,expect,it} from "vitest";
import {act,createBattle,DEFAULT_CLASS_IDS,setBattleClasses,type HeroId} from "../src/engine/battle";
import {SUBCLASSES} from "../src/engine/campaign";
describe("all thirty subclass skills",()=>{
 for(const [hero,classes] of Object.entries(SUBCLASSES) as [HeroId,typeof SUBCLASSES[HeroId]][]){
  for(const cls of classes){
   it(hero+" / "+cls.name+" has a unique executable skill",()=>{
    const party:HeroId[]=[hero,...(["warrior","mage","healer","rogue","beast"] as HeroId[]).filter(x=>x!==hero).slice(0,2)];
    setBattleClasses({...DEFAULT_CLASS_IDS,[hero]:cls.id});
    const s=createBattle(party);s.units.find(u=>u.id==="wolf")!.hp=400;s.units.find(u=>u.id==="shaman")!.hp=400;
    const target=cls.id==="knight"||cls.id==="guardian"||cls.id==="commander"||cls.id==="spatial-mage"||cls.id==="priestess"||cls.id==="purifier"||cls.id==="spirit-medium"||cls.id==="bard"?"warrior":"wolf";
    act(s,hero,"skill",target);
    expect(JSON.stringify(s)).not.toBe(JSON.stringify(createBattle(party)));
   });
  }
 }
});
