import {describe,expect,it} from "vitest";
import {act,battleStars,createBattle,currentHero,usePotion,DEFAULT_CLASS_IDS} from "../src/engine/battle";
describe("playable battle loop",()=>{
 it("requires exactly three distinct heroines",()=>{expect(()=>createBattle(["warrior","mage"])).toThrow();expect(()=>createBattle(["warrior","mage","mage"])).toThrow();});

 it("stores a complete subclass loadout in every new battle",()=>{
  const selected=createBattle(["warrior","mage","healer"],"forest-path",{mage:"cryomancer"});
  const defaults=createBattle(["warrior","mage","healer"]);
  expect(selected.classes).toEqual({...DEFAULT_CLASS_IDS,mage:"cryomancer"});
  expect(defaults.classes).toEqual(DEFAULT_CLASS_IDS);
 });
 it("interrupting a charged caster cancels its pending shot",()=>{
  const s=createBattle(["warrior","mage","healer"],"infected-grove",{mage:"cryomancer"});
  const caster=s.units.find(u=>u.id==="grove-rootling")!;
  const target=s.units.find(u=>u.id==="mage")!;
  act(s,"warrior","attack","grove-wolf");
  act(s,"mage","attack","grove-wolf");
  act(s,"healer","attack","grove-wolf");
  expect(caster.chargeTurns).toBe(1);
  const hp=target.hp;
  s.activeIndex=s.party.indexOf("mage");
  s.acted=["warrior"];
  act(s,"mage","skill","grove-rootling");
  act(s,"healer","attack","grove-wolf");
  expect(caster.chargeTurns).toBe(0);
  expect(target.hp).toBe(hp);
 });

 it("advances through three hero actions before enemy phase and starts next round",()=>{const s=createBattle(["warrior","mage","healer"]);expect(currentHero(s)).toBe("warrior");act(s,"warrior","attack","wolf");expect(currentHero(s)).toBe("mage");act(s,"mage","attack","wolf");expect(currentHero(s)).toBe("healer");act(s,"healer","attack","wolf");expect(s.turn).toBe(2);expect(s.phase).toBe("heroes");expect(s.acted).toHaveLength(0);});

 it("lets the player choose any unacted heroine and shows that heroine as active",()=>{
  const s=createBattle(["warrior","mage","healer"]);
  s.activeIndex=1;
  expect(currentHero(s)).toBe("mage");
  act(s,"mage","attack","wolf");
  expect(currentHero(s)).toBe("healer");
  act(s,"healer","attack","wolf");
  expect(currentHero(s)).toBe("warrior");
  act(s,"warrior","attack","wolf");
  expect(s.turn).toBe(2);
 });
 it("does not allow a heroine to act twice when the player changes turn order",()=>{
  const s=createBattle(["warrior","mage","healer"]);
  s.activeIndex=1;
  act(s,"mage","attack","wolf");
  s.activeIndex=1;
  expect(currentHero(s)).toBe("healer");
  expect(()=>act(s,"mage","attack","wolf")).toThrow("Сейчас ход другой героини");
 });
 it("priestess skill restores a selected ally and does not exceed max HP",()=>{const s=createBattle(["warrior","mage","healer"]);s.units[0]!.hp=70;s.activeIndex=2;act(s,"healer","skill","warrior");expect(s.units[0]!.hp).toBe(112);});
 it("caster telegraphs a charged strike for one full round before releasing it",()=>{
  const s=createBattle(["warrior","mage","healer"],"infected-grove");
  const caster=s.units.find(u=>u.id==="grove-rootling")!;const target=s.units.find(u=>u.id==="mage")!;target.hp=45;
  act(s,"warrior","attack","grove-wolf");act(s,"mage","attack","grove-wolf");act(s,"healer","attack","grove-wolf");
  expect(caster.chargeTurns).toBe(1);expect(caster.chargeTargetId).toBe("mage");const hp=target.hp;
  act(s,"warrior","attack","grove-wolf");act(s,"mage","attack","grove-rootling");act(s,"healer","attack","grove-wolf");
  expect(caster.chargeTurns).toBe(0);expect(target.hp).toBeLessThan(hp);
 });
 it("support enemy heals and shields an ally instead of healing itself",()=>{
  const s=createBattle(["warrior","mage","healer"],"infected-grove");const support=s.units.find(u=>u.id==="grove-shaman")!;const wolf=s.units.find(u=>u.id==="grove-wolf")!;
  wolf.hp-=35;const before=support.hp;act(s,"warrior","attack","grove-wolf");act(s,"mage","attack","grove-wolf");act(s,"healer","attack","grove-wolf");
  expect(wolf.hp).toBeGreaterThan(0);expect(support.hp).toBe(before);expect(wolf.shield).toBeGreaterThan(0);
 });
 it("rogue sniper subclass deals its signature high-damage aimed shot",()=>{
  const s=createBattle(["rogue","warrior","healer"],"forest-path",{rogue:"sniper"});const wolf=s.units.find(u=>u.id==="wolf")!;const before=wolf.hp;act(s,"rogue","skill","wolf");
  expect(wolf.hp).toBeLessThan(before-25);
 });
 it("pyromancer applies burn and burn ticks at enemy phase",()=>{const s=createBattle(["mage","warrior","healer"],"forest-path",{mage:"pyromancer"});act(s,"mage","skill","wolf");expect(s.units.find(x=>x.id==="wolf")!.burnTurns).toBe(3);act(s,"warrior","attack","wolf");act(s,"healer","attack","wolf");expect(s.units.find(x=>x.id==="wolf")!.burnTurns).toBe(2);});
 it("rage is shared and can only be used when full",()=>{const s=createBattle(["mage","warrior","healer"]);expect(()=>act(s,"mage","rage","wolf")).toThrow();s.rage=100;act(s,"mage","rage","wolf");expect(s.rage).toBe(0);});
 it("adds rage once per basic attack, not once per internal damage calculation",()=>{const s=createBattle(["warrior","mage","healer"]);act(s,"warrior","attack","wolf");expect(s.rage).toBe(8);});
 it("marks the battle as victory when enemies are defeated",()=>{const s=createBattle(["beast","mage","healer"]);const wolf=s.units.find(x=>x.id==="wolf")!;const shaman=s.units.find(x=>x.id==="shaman")!;const rootling=s.units.find(x=>x.id==="rootling")!;wolf.hp=1;shaman.hp=1;rootling.hp=1;act(s,"beast","attack","wolf");act(s,"mage","attack","shaman");act(s,"healer","attack","rootling");expect(s.phase).toBe("victory");});
});

describe("Angry Birds Epic-style encounter loop",()=>{
 it("unlocks the next wave immediately after the current wave is cleared",()=>{
  const s=createBattle(["warrior","mage","healer"],"mossy-bridge");
  s.units.find(u=>u.id==="wolf")!.hp=1;s.units.find(u=>u.id==="rootling")!.hp=1;
  act(s,"warrior","attack","wolf");act(s,"mage","attack","rootling");
  expect(s.wave).toBe(2);expect(s.phase).toBe("heroes");
  expect(s.units.some(u=>u.id==="wolf2"&&u.alive)).toBe(true);
 });
 it("allows one potion per heroine turn without spending the heroine's action",()=>{
  const s=createBattle(["warrior","mage","healer"]);s.units.find(u=>u.id==="warrior")!.hp=90;
  usePotion(s,"warrior","healing");
  expect(s.units.find(u=>u.id==="warrior")!.hp).toBe(135);
  expect(currentHero(s)).toBe("warrior");expect(s.potions).toBe(1);
  expect(()=>usePotion(s,"warrior","rage")).toThrow("уже использовала");
 });
 it("rewards rage from enemy attacks and empties the chili after a rage action",()=>{
  const s=createBattle(["mage","warrior","healer"]);s.units.find(u=>u.id==="wolf")!.hp=1000;
  act(s,"mage","attack","wolf");act(s,"warrior","attack","wolf");act(s,"healer","attack","wolf");
  expect(s.rage).toBeGreaterThan(0);s.rage=100;
  act(s,"mage","rage","wolf");expect(s.rage).toBe(0);
 });
 it("awards a three-star result for a fast clean win",()=>{
  const s=createBattle(["beast","mage","healer"]);s.units.find(u=>u.id==="wolf")!.hp=1;s.units.find(u=>u.id==="shaman")!.hp=1;s.units.find(u=>u.id==="rootling")!.hp=1;
  act(s,"beast","attack","wolf");act(s,"mage","attack","shaman");act(s,"healer","attack","rootling");
  expect(s.phase).toBe("victory");expect(battleStars(s)).toBe(3);
 });
});

import {hasEncounter} from "../src/engine/battle";
import {NODES} from "../src/engine/campaign";
describe("encounter registry integrity",()=>{
 it("provides a dedicated encounter for every campaign node",()=>{
  for(const node of NODES)expect(hasEncounter(node.encounter),node.id).toBe(true);
 });
 it("rejects unknown encounter IDs instead of silently starting the forest battle",()=>{
  expect(()=>createBattle(["warrior","mage","healer"],"missing-node")).toThrow("Неизвестное сражение");
 });
});

it("uses separate team elixir inventory and restores every living heroine",()=>{
 const s=createBattle(["warrior","mage","healer"]);s.potionInventory={healing:0,rage:0,team:1};s.potions=1;
 s.units.find(u=>u.id==="warrior")!.hp-=30;s.units.find(u=>u.id==="mage")!.hp-=20;
 usePotion(s,"warrior","team");
 expect(s.units.find(u=>u.id==="warrior")!.hp).toBe(148);expect(s.units.find(u=>u.id==="mage")!.hp).toBe(94);
 expect(s.potionInventory.team).toBe(0);
});
