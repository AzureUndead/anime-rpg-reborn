import {describe,expect,it} from "vitest";
import {blueprintsAtWorkshop,buyBlueprint,craft,DEFAULT_SAVE,equip,GEAR,NODES,rewardNode,upgradeForge,upgradeGear,WORKSHOPS} from "../src/engine/campaign";
import type {GameSave} from "../src/engine/campaign";
function fresh():GameSave{return structuredClone(DEFAULT_SAVE);}
describe("campaign progression and workshop",()=>{
 it("crafts equipment from gathered materials",()=>{const s=fresh();craft(s,"bronze-sword");expect(s.inventory).toContain("bronze-sword");expect(s.materials.ore).toBe(4);});
 it("rejects crafting when materials are missing",()=>{const s=fresh();s.materials.ore=0;expect(()=>craft(s,"bronze-sword")).toThrow("Недостаточно материалов");});
 it("gives every heroine a distinct signature weapon and prevents cross-equipping",()=>{
  const s=fresh();
  s.materials.ore=100;s.materials.wood=100;
  for(const id of ["bronze-sword","ether-staff","healing-staff","hunter-bow","tiger-claws"]){if(!s.blueprints.includes(id))s.blueprints.push(id);craft(s,id);}
  expect(GEAR.filter(g=>g.slot==="weapon")).toHaveLength(5);
  for(const weapon of GEAR.filter(g=>g.slot==="weapon")){
   expect(()=>equip(s,weapon.heroineId==="warrior"?"mage":"warrior",weapon.id)).toThrow("предназначено для другой героини");
   equip(s,weapon.heroineId!,weapon.id);
  }
  expect(s.gear.warrior.weapon).toBe("bronze-sword");
  expect(s.gear.mage.weapon).toBe("ether-staff");
  expect(s.gear.healer.weapon).toBe("healing-staff");
  expect(s.gear.rogue.weapon).toBe("hunter-bow");
  expect(s.gear.beast.weapon).toBe("tiger-claws");
 });
 it("does not allow crafting duplicate signature weapons",()=>{const s=fresh();craft(s,"bronze-sword");expect(()=>craft(s,"bronze-sword")).toThrow("уже создан");});
 it("equips crafted gear and makes it available to the party",()=>{const s=fresh();craft(s,"oak-buckler");equip(s,"warrior","oak-buckler");expect(s.gear.warrior.offhand).toBe("oak-buckler");expect(GEAR.find(g=>g.id===s.gear.warrior.offhand)?.health).toBe(18);});
 it("adds three later campaign encounters",()=>{expect(NODES.map(n=>n.id)).toContain("infected-grove");expect(NODES.map(n=>n.id)).toContain("ether-well");expect(NODES.map(n=>n.id)).toContain("boundary-gate");});
 it("clearing a route node unlocks the next one and grants resources once",()=>{const s=fresh();rewardNode(s,"forest-path",2);expect(s.unlockedNode).toBe(2);expect(s.coins).toBe(48);const ore=s.materials.ore;rewardNode(s,"forest-path",3);expect(s.materials.ore).toBe(ore+1);expect(s.bestStars["forest-path"]).toBe(3);});
});

describe("blueprint and equipment crafting",()=>{
 it("requires purchasing a blueprint before crafting equipment",()=>{
  const s=structuredClone(DEFAULT_SAVE);expect(()=>craft(s,"ether-staff")).toThrow("чертёж");
  buyBlueprint(s,"ether-staff");expect(s.blueprints).toContain("ether-staff");
  craft(s,"ether-staff");expect(s.inventory).toContain("ether-staff");expect(s.gearStars["ether-staff"]).toBe(1);
 });
 it("upgrades crafted gear by spending the original recipe materials and caps at three stars",()=>{
  const s=structuredClone(DEFAULT_SAVE);s.blueprints.push("bronze-sword");s.materials.ore=100;s.materials.wood=100;craft(s,"bronze-sword");upgradeGear(s,"bronze-sword");expect(s.gearStars["bronze-sword"]).toBe(2);upgradeGear(s,"bronze-sword");expect(s.gearStars["bronze-sword"]).toBe(3);expect(()=>upgradeGear(s,"bronze-sword")).toThrow("максимальный");
 });
 it("rejects blueprint purchases when coins are insufficient",()=>{
  const s=structuredClone(DEFAULT_SAVE);s.coins=0;expect(()=>buyBlueprint(s,"tiger-claws")).toThrow("монет");
 });
});

it("forge upgrades raise the minimum crafting quality and replaying cleared levels yields materials",()=>{
 const s=structuredClone(DEFAULT_SAVE);s.materials.ore=100;s.materials.wood=100;s.coins=100;
 upgradeForge(s);expect(s.forgeLevel).toBe(2);s.blueprints.push("bronze-sword");craft(s,"bronze-sword");expect(s.gearStars["bronze-sword"]).toBe(2);
 const before=s.materials.ore;rewardNode(s,"forest-path",2);expect(s.materials.ore).toBeGreaterThan(before);
});

describe("map workshops and blueprint provenance",()=>{
 it("places blueprint vendors at distinct campaign map locations",()=>{
  const s=fresh();
  expect(WORKSHOPS.length).toBeGreaterThanOrEqual(4);
  expect(blueprintsAtWorkshop("mossy-bridge",s).map(x=>x.id)).toContain("ether-staff");
  expect(blueprintsAtWorkshop("forest-path",s).some(x=>x.id==="ether-staff")).toBe(false);
 });
 it("only lets a workshop sell its own blueprints",()=>{
  const s=fresh();
  expect(()=>buyBlueprint(s,"ether-staff","forest-path")).toThrow("другой мастерской");
  buyBlueprint(s,"ether-staff","mossy-bridge");
  expect(s.blueprints).toContain("ether-staff");
 });
});
