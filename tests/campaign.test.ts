import {describe,expect,it} from "vitest";
import {buyBlueprint,brewPotion,craft,DEFAULT_SAVE,equip,GEAR,gearReadiness,NODES,rewardNode,upgradeCauldron,upgradeForge,upgradeGear} from "../src/engine/campaign";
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
 it("contains fifteen distinct levels for the full first act",()=>{expect(NODES).toHaveLength(15);expect(NODES.map(n=>n.index)).toEqual(Array.from({length:15},(_,i)=>i+1));expect(NODES.map(n=>n.id)).toContain("infected-grove");expect(NODES.map(n=>n.id)).toContain("ether-well");expect(NODES.map(n=>n.id)).toContain("boundary-gate");expect(NODES.map(n=>n.id)).toContain("rift-heart");});
 it("adds a full tiered accessory progression for the second half of Act I",()=>{const accessories=GEAR.filter(g=>g.slot==="offhand");expect(accessories.length).toBeGreaterThanOrEqual(13);expect(accessories.some(g=>g.id==="riftward-seal"&&(g.defense??0)>=13)).toBe(true);const s=fresh();rewardNode(s,"rift-heart",3);expect(s.coins).toBeGreaterThan(100);expect(s.materials.ore).toBeGreaterThan(20);});
 it("blocks later stages until every party member has a weapon and a defensive accessory",()=>{const s=fresh();const party=["warrior","mage","healer"] as const;expect(gearReadiness(s,[...party],5).ready).toBe(false);for(const id of party){const weapon=GEAR.find(g=>g.slot==="weapon"&&g.heroineId===id)!;const accessory=GEAR.find(g=>g.id==="oak-buckler")!;s.inventory.push(weapon.id,accessory.id);s.gear[id].weapon=weapon.id;s.gear[id].offhand=accessory.id;}expect(gearReadiness(s,[...party],8).ready).toBe(true);expect(gearReadiness(s,[...party],11).ready).toBe(false);for(const id of party){for(const gearId of [s.gear[id].weapon!,s.gear[id].offhand!])s.gearStars[gearId]=2;}expect(gearReadiness(s,[...party],11).ready).toBe(true);expect(gearReadiness(s,[...party],14).ready).toBe(false);});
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

describe("alchemy progression",()=>{
 it("brews all three potion families from a separate ingredient bag",()=>{
  const s=structuredClone(DEFAULT_SAVE);s.alchemyIngredients={vials:30,water:30,berries:30,roots:30};s.unlockedAlchemy=["healing-draught","rage-tonic","team-elixir"];
  expect(brewPotion(s,"healing-draught")).toBe(1);expect(s.potionStock.healing).toBe(3);
  brewPotion(s,"rage-tonic");brewPotion(s,"team-elixir");
  expect(s.potionStock.rage).toBe(1);expect(s.potionStock.team).toBe(1);
 });
 it("increases guaranteed potion yield with cauldron level",()=>{
  const s=structuredClone(DEFAULT_SAVE);s.alchemyIngredients={vials:30,water:30,berries:30,roots:30};
  upgradeCauldron(s);expect(s.cauldronLevel).toBe(2);expect(brewPotion(s,"healing-draught")).toBe(2);expect(s.potionStock.healing).toBe(4);
 });
 it("rejects locked recipes and insufficient ingredients without spending anything",()=>{
  const s=structuredClone(DEFAULT_SAVE);expect(()=>brewPotion(s,"rage-tonic")).toThrow("не открыт");
  s.alchemyIngredients={vials:0,water:0,berries:0,roots:0};expect(()=>brewPotion(s,"healing-draught")).toThrow("Недостаточно");expect(s.potionStock.healing).toBe(2);
 });
});

it("replaying a cleared encounter grants a small repeatable alchemy ingredient drop",()=>{
 const s=structuredClone(DEFAULT_SAVE);rewardNode(s,"forest-path",2);
 const before={...s.alchemyIngredients};rewardNode(s,"forest-path",2);
 expect(s.alchemyIngredients.vials).toBe(before.vials+1);
 expect(s.alchemyIngredients.water).toBe(before.water+1);
 expect(s.alchemyIngredients.berries).toBe(before.berries);
 expect(s.alchemyIngredients.roots).toBe(before.roots);
});
