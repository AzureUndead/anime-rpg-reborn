import {describe,expect,it} from "vitest";
import {act,createBattle,currentHero} from "../src/engine/battle";
describe("playable battle loop",()=>{
 it("requires exactly three distinct heroines",()=>{expect(()=>createBattle(["warrior","mage"])).toThrow();expect(()=>createBattle(["warrior","mage","mage"])).toThrow();});
 it("advances through three hero actions before enemy phase and starts next round",()=>{const s=createBattle(["warrior","mage","healer"]);expect(currentHero(s)).toBe("warrior");act(s,"warrior","attack","wolf");expect(currentHero(s)).toBe("mage");act(s,"mage","attack","wolf");expect(currentHero(s)).toBe("healer");act(s,"healer","attack","wolf");expect(s.turn).toBe(2);expect(s.phase).toBe("heroes");expect(s.acted).toHaveLength(0);});
 it("healer skill restores a selected ally and does not exceed max HP",()=>{const s=createBattle(["warrior","mage","healer"]);s.units[0]!.hp=70;act(s,"warrior","attack","wolf");act(s,"mage","attack","wolf");act(s,"healer","skill","warrior");expect(s.units[0]!.hp).toBe(102);});
 it("mage applies burn and burn ticks at enemy phase",()=>{const s=createBattle(["mage","warrior","healer"]);act(s,"mage","skill","wolf");expect(s.units.find(x=>x.id==="wolf")!.burnTurns).toBe(2);act(s,"warrior","attack","wolf");act(s,"healer","attack","wolf");expect(s.units.find(x=>x.id==="wolf")!.burnTurns).toBe(1);});
 it("rage is shared and can only be used when full",()=>{const s=createBattle(["mage","warrior","healer"]);expect(()=>act(s,"mage","rage","wolf")).toThrow();s.rage=100;act(s,"mage","rage","wolf");expect(s.rage).toBe(0);});
 it("marks the battle as victory when enemies are defeated",()=>{const s=createBattle(["beast","mage","healer"]);const wolf=s.units.find(x=>x.id==="wolf")!;const shaman=s.units.find(x=>x.id==="shaman")!;wolf.hp=1;shaman.hp=1;act(s,"beast","attack","wolf");act(s,"mage","attack","shaman");expect(s.phase).toBe("victory");});
});
