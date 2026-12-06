import {describe,expect,it} from "vitest";
import {craft,DEFAULT_SAVE,equip,GEAR,rewardNode} from "../src/engine/campaign";
import type {GameSave} from "../src/engine/campaign";
function fresh():GameSave{return structuredClone(DEFAULT_SAVE);}
describe("campaign progression and workshop",()=>{
 it("crafts equipment from gathered materials",()=>{const s=fresh();craft(s,"bronze-sword");expect(s.inventory).toContain("bronze-sword");expect(s.materials.ore).toBe(4);});
 it("rejects crafting when materials are missing",()=>{const s=fresh();s.materials.ore=0;expect(()=>craft(s,"bronze-sword")).toThrow("Недостаточно материалов");});
 it("equips crafted gear and makes it available to the party",()=>{const s=fresh();craft(s,"oak-buckler");equip(s,"warrior","oak-buckler");expect(s.gear.warrior.offhand).toBe("oak-buckler");expect(GEAR.find(g=>g.id===s.gear.warrior.offhand)?.health).toBe(18);});
 it("clearing a route node unlocks the next one and grants resources once",()=>{const s=fresh();rewardNode(s,"forest-path",2);expect(s.unlockedNode).toBe(2);expect(s.coins).toBe(48);const ore=s.materials.ore;rewardNode(s,"forest-path",3);expect(s.materials.ore).toBe(ore);expect(s.bestStars["forest-path"]).toBe(3);});
});
