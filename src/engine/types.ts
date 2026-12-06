export type UnitId = string;
export type StatusId = "burning"|"poison"|"frozen"|"stunned"|"marked"|"armor_broken"|"guarded";
export interface StatusEffect { id: StatusId; sourceId: UnitId; turnsRemaining: number; stacks: number; magnitude: number }
export interface CombatStats { maxHp: number; attack: number; defense: number; speed: number }
export interface CombatUnit { id: UnitId; name: string; side: "heroes"|"enemies"; stats: CombatStats; hp: number; statuses: StatusEffect[]; alive: boolean }
export type WeaponPassive = {kind:"critical";chance:number;bonusDamage:number}|{kind:"stun";chance:number;duration:number}|{kind:"dispel";chance:number}|{kind:"follow_up";chance:number;damageRatio:number}|{kind:"lifesteal";ratio:number};
export interface WeaponDefinition { id:string; name:string; attackBonus:number; passive:WeaponPassive }
export type DefensivePassive = {kind:"might";attackBonusPercent:number}|{kind:"vitality";maxHpBonusPercent:number}|{kind:"resilience";damageReductionPercent:number};
export interface DefensiveItemDefinition { id:string; name:string; healthBonus:number; passive:DefensivePassive }
export interface SubclassDefinition { id:string; heroineId:string; name:string; description:string; basicAbilityId:string; alternateAbilityId:string }
export interface EquipmentLoadout { classArmorId:string; weaponId:string; defensiveItemId:string }
export interface RageState { current:number; maximum:number }
export interface CombatState { units:CombatUnit[]; rage:RageState; turnNumber:number; activeHeroIndex:number; phase:"heroes"|"enemies"|"victory"|"defeat"; log:string[] }
export type CombatAction = {kind:"attack";actorId:UnitId;targetId:UnitId}|{kind:"ability";actorId:UnitId;targetId:UnitId;abilityId:string};
export interface AbilityDefinition { id:string; name:string; target:"enemy"|"ally"|"self"|"all_enemies"|"all_allies"; power:number; healing?:number; status?:{id:StatusId;duration:number;magnitude:number}; rageGain?:number }
