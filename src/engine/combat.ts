import type {AbilityDefinition,CombatAction,CombatState,CombatUnit,StatusEffect} from "./types";
export interface ResolveContext { abilities:Record<string,AbilityDefinition> }
function log(state:CombatState,message:string){state.log.unshift(message);state.log=state.log.slice(0,30)}
function unit(state:CombatState,id:string){const found=state.units.find(x=>x.id===id);if(!found)throw new Error(`Unknown unit: ${id}`);return found}
function applyStatus(target:CombatUnit,effect:StatusEffect){const old=target.statuses.find(x=>x.id===effect.id);if(old){old.turnsRemaining=Math.max(old.turnsRemaining,effect.turnsRemaining);old.stacks=Math.min(5,old.stacks+effect.stacks);old.magnitude=Math.max(old.magnitude,effect.magnitude)}else target.statuses.push({...effect})}
function damage(state:CombatState,source:CombatUnit,target:CombatUnit,raw:number){const broken=target.statuses.some(x=>x.id==="armor_broken"),guarded=target.statuses.some(x=>x.id==="guarded");const defense=broken?Math.floor(target.stats.defense*.5):target.stats.defense;const amount=Math.max(1,Math.floor((raw-defense)*(guarded ? 0.5 : 1)));target.hp=Math.max(0,target.hp-amount);target.alive=target.hp>0;log(state,`${source.name} наносит ${amount} урона: ${target.name}.`);return amount}
export function resolveAction(state:CombatState,action:CombatAction,ctx:ResolveContext):CombatState{
 if(state.phase!=="heroes")throw new Error("Hero action is not currently allowed");
 const actor=unit(state,action.actorId),target=unit(state,action.targetId);
 if(!actor.alive||actor.side!=="heroes")throw new Error("Actor cannot act");
 if(!target.alive)throw new Error("Target is defeated");
 if(action.kind==="attack"){if(target.side!=="enemies")throw new Error("Basic attack requires an enemy target");damage(state,actor,target,actor.stats.attack);state.rage.current=Math.min(state.rage.maximum,state.rage.current+10)}
 else{
  const a=ctx.abilities[action.abilityId];if(!a)throw new Error(`Unknown ability: ${action.abilityId}`);
  const valid=a.target==="enemy"?target.side==="enemies":a.target==="ally"?target.side==="heroes":a.target==="self"?target.id===actor.id:a.target==="all_enemies"?target.side==="enemies":target.side==="heroes";
  if(!valid)throw new Error("Invalid ability target");
  if(a.target==="all_enemies"){for(const e of state.units.filter(x=>x.side==="enemies"&&x.alive))damage(state,actor,e,a.power)}
  else if(a.target==="all_allies"){for(const ally of state.units.filter(x=>x.side==="heroes"&&x.alive)){ally.hp=Math.min(ally.stats.maxHp,ally.hp+(a.healing??0));log(state,`${ally.name} восстановила здоровье.`)}}
  else if(a.healing!==undefined){target.hp=Math.min(target.stats.maxHp,target.hp+a.healing);log(state,`${actor.name} лечит ${target.name}.`)}
  else damage(state,actor,target,a.power);
  if(a.status&&a.target!=="all_allies")applyStatus(target,{...a.status,sourceId:actor.id,turnsRemaining:a.status.duration,stacks:1});
  state.rage.current=Math.min(state.rage.maximum,state.rage.current+(a.rageGain??0));
 }
 state.activeHeroIndex++;
 if(state.units.every(x=>x.side!=="enemies"||!x.alive))state.phase="victory";
 return state
}
export function tickStatuses(state:CombatState){for(const u of state.units){if(!u.alive)continue;for(const s of [...u.statuses]){if(s.id==="burning"||s.id==="poison"){u.hp=Math.max(0,u.hp-Math.max(1,s.magnitude*s.stacks));u.alive=u.hp>0}s.turnsRemaining--}u.statuses=u.statuses.filter(s=>s.turnsRemaining>0)}}
