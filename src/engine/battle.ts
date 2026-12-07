export type HeroId = "warrior" | "mage" | "healer" | "rogue" | "beast";
export type Side = "heroes" | "enemies";
export interface Unit {
  id:string; name:string; side:Side; hp:number; maxHp:number; attack:number; defense:number;
  guardTurns:number; burnTurns:number; burnDamage:number; marked:boolean; alive:boolean; chargeTurns:number; chargeTargetId:string|null; skillCooldown:number; tauntTurns:number;
  shield:number; stunned:boolean; role:"bruiser"|"support"|"caster";
}
export interface BattleState {
  units:Unit[]; party:HeroId[]; activeIndex:number; turn:number; rage:number;
  phase:"heroes"|"enemies"|"victory"|"defeat"; log:string[]; acted:string[];
  wave:number; waveCount:number; potions:number; potionInventory:Record<PotionKind,number>; potionsUsed:string[];
  defeated:number; initialHp:number; encounterId:string; classes:Record<HeroId,string>;
}
export type HeroAction = "attack"|"skill"|"rage";
export const DEFAULT_CLASS_IDS:Record<HeroId,string>={warrior:"knight",mage:"pyromancer",healer:"priestess",rogue:"sniper",beast:"berserker"};
export type PotionKind = "healing"|"rage"|"team";
export const HEROES:{id:HeroId;name:string;role:string;tagline:string;skill:string;skillText:string;hp:number;attack:number;defense:number;rage:string;portrait:string}[]=[
 {id:"warrior",name:"Аурелия",role:"Воительница",tagline:"Защита и контроль",skill:"Стойка стража",skillText:"Союзница получает защиту на 2 хода",hp:150,attack:24,defense:13,rage:"Боевой приказ: весь отряд получает щит",portrait:"aurelia"},
 {id:"mage",name:"Мира",role:"Чародейка",tagline:"Магия и урон по области",skill:"Огненная печать",skillText:"Урон и горение на 2 хода",hp:94,attack:30,defense:5,rage:"Метеор: мощный удар по всем врагам",portrait:"mira"},
 {id:"healer",name:"Селена",role:"Целительница",tagline:"Лечение и поддержка",skill:"Живительный свет",skillText:"Восстанавливает союзнице 38 здоровья",hp:118,attack:17,defense:8,rage:"Благословение: лечит всю команду",portrait:"selena"},
 {id:"rogue",name:"Лианна",role:"Следопыт",tagline:"Метки и точечный урон",skill:"Охотничья метка",skillText:"Следующая атака по цели наносит больше урона",hp:106,attack:26,defense:7,rage:"Шквал стрел: поражает всех врагов",portrait:"lianna"},
 {id:"beast",name:"Тигрица",role:"Зверолюдка",tagline:"Натиск и разрушение",skill:"Разрывающий выпад",skillText:"Мощный удар по одной цели",hp:132,attack:29,defense:9,rage:"Звериный рёв: тяжёлый удар и ослабление",portrait:"tigress"}
];
export const ENCOUNTERS:Record<string,{waves:{id:string;name:string;hp:number;attack:number;defense:number;role:Unit["role"]}[][]}>={
 "forest-path":{waves:[[
  {id:"wolf",name:"Порченый волк",hp:108,attack:24,defense:5,role:"bruiser"},
  {id:"shaman",name:"Лесной шаман",hp:92,attack:16,defense:3,role:"support"},
  {id:"rootling",name:"Корневой паразит",hp:76,attack:17,defense:2,role:"caster"}
 ]]},
 "mossy-bridge":{waves:[
  [{id:"wolf",name:"Порченый волк",hp:105,attack:20,defense:5,role:"bruiser"},{id:"rootling",name:"Корневой паразит",hp:72,attack:14,defense:2,role:"caster"}],
  [{id:"shaman",name:"Старший шаман",hp:132,attack:16,defense:5,role:"support"},{id:"wolf2",name:"Вожак стаи",hp:128,attack:21,defense:6,role:"bruiser"}]
 ]},
 "old-mill":{waves:[
  [{id:"rootling",name:"Корневой паразит",hp:78,attack:12,defense:2,role:"caster"},{id:"wolf",name:"Порченый волк",hp:116,attack:21,defense:5,role:"bruiser"}],
  [{id:"shaman",name:"Лесной шаман",hp:100,attack:15,defense:4,role:"support"},{id:"rootling2",name:"Гнилой росток",hp:86,attack:13,defense:3,role:"caster"}],
  [{id:"alpha",name:"Альфа заражённой стаи",hp:240,attack:29,defense:8,role:"bruiser"}]
 ]},
 "watchtower":{waves:[[{id:"sentinel",name:"Осквернённый страж",hp:190,attack:27,defense:9,role:"bruiser"},{id:"acolyte",name:"Послушник Предела",hp:110,attack:17,defense:5,role:"support"}],[{id:"sentinel-alpha",name:"Страж сторожевой башни",hp:280,attack:32,defense:11,role:"bruiser"}]]},
 "infected-grove":{waves:[[{id:"grove-wolf",name:"Вожак чащи",hp:150,attack:25,defense:6,role:"bruiser"},{id:"grove-rootling",name:"Корневой стрелок",hp:92,attack:22,defense:4,role:"caster"},{id:"grove-shaman",name:"Шаман-целитель",hp:108,attack:13,defense:4,role:"support"}],[{id:"grove-alpha",name:"Матёрый заражённый",hp:265,attack:31,defense:8,role:"bruiser"},{id:"grove-acolyte",name:"Плетельщик корней",hp:125,attack:19,defense:5,role:"caster"}]]},
 "ether-well":{waves:[[{id:"well-caster-a",name:"Эфирный заклинатель",hp:118,attack:24,defense:4,role:"caster"},{id:"well-caster-b",name:"Ученик колодца",hp:96,attack:21,defense:3,role:"caster"},{id:"well-guard",name:"Рунный хранитель",hp:155,attack:17,defense:10,role:"support"}],[{id:"well-sentinel",name:"Страж источника",hp:310,attack:33,defense:12,role:"bruiser"},{id:"well-priest",name:"Жрец эфира",hp:145,attack:18,defense:5,role:"support"}]]},
 "boundary-gate":{waves:[[{id:"gate-acolyte-a",name:"Послушник Предела",hp:125,attack:17,defense:5,role:"support"},{id:"gate-acolyte-b",name:"Проклинатель Предела",hp:105,attack:21,defense:4,role:"caster"},{id:"gate-warden",name:"Страж заставы",hp:205,attack:24,defense:10,role:"bruiser"}],[{id:"boundary-keeper",name:"Хранитель Предела",hp:430,attack:31,defense:13,role:"bruiser"},{id:"boundary-oracle",name:"Оракул Предела",hp:165,attack:22,defense:6,role:"caster"}]]}

 "ashen-road":{waves:[[{id:"ash-hound",name:"Пепельная гончая",hp:180,attack:30,defense:10,role:"bruiser"},{id:"ash-cultist",name:"Пепельный культист",hp:145,attack:24,defense:8,role:"caster"}],[{id:"ash-brute",name:"Пепельный громила",hp:290,attack:34,defense:14,role:"bruiser"}]]},
 "broken-aqueduct":{waves:[[{id:"aqueduct-sentinel",name:"Страж акведука",hp:235,attack:31,defense:15,role:"bruiser"},{id:"water-mender",name:"Водяной лекарь",hp:175,attack:22,defense:9,role:"support"}],[{id:"drowned-archer",name:"Утопленный стрелок",hp:180,attack:29,defense:11,role:"caster"},{id:"aqueduct-guardian",name:"Хранитель шлюза",hp:315,attack:36,defense:16,role:"bruiser"}]]},
 "sunken-sanctum":{waves:[[{id:"sanctum-priest",name:"Жрец затонувшего святилища",hp:190,attack:25,defense:11,role:"support"},{id:"silt-wraith",name:"Илистый призрак",hp:205,attack:32,defense:13,role:"caster"}],[{id:"sanctum-knight",name:"Рыцарь глубин",hp:360,attack:38,defense:18,role:"bruiser"}]]},
 "glass-desert":{waves:[[{id:"glass-stalker",name:"Стеклянный охотник",hp:225,attack:35,defense:17,role:"bruiser"},{id:"mirage-witch",name:"Ведьма миражей",hp:190,attack:31,defense:12,role:"caster"}],[{id:"dune-mender",name:"Песчаный заклинатель",hp:205,attack:26,defense:13,role:"support"},{id:"glass-beast",name:"Зверь из стекла",hp:390,attack:39,defense:19,role:"bruiser"}]]},
 "shattered-observatory":{waves:[[{id:"star-scribe",name:"Звёздный писец",hp:215,attack:32,defense:14,role:"caster"},{id:"astral-guard",name:"Астральный страж",hp:280,attack:35,defense:18,role:"bruiser"}],[{id:"observatory-priest",name:"Хранитель созвездий",hp:235,attack:28,defense:15,role:"support"},{id:"fallen-astronomer",name:"Падший астроном",hp:440,attack:42,defense:20,role:"bruiser"}]]},
 "ember-forge":{waves:[[{id:"forge-hound",name:"Кузнечная гончая",hp:260,attack:37,defense:18,role:"bruiser"},{id:"ember-sage",name:"Мудрец углей",hp:220,attack:33,defense:15,role:"caster"}],[{id:"forge-priest",name:"Смотритель горна",hp:250,attack:29,defense:16,role:"support"},{id:"iron-colossus",name:"Железный колосс",hp:510,attack:44,defense:22,role:"bruiser"}]]},
 "crown-of-thorns":{waves:[[{id:"thorn-keeper",name:"Страж тернового венца",hp:310,attack:39,defense:20,role:"bruiser"},{id:"thorn-oracle",name:"Оракул шипов",hp:245,attack:35,defense:16,role:"caster"},{id:"thorn-mender",name:"Корневая жрица",hp:230,attack:28,defense:14,role:"support"}],[{id:"thorn-queen",name:"Королева терновника",hp:620,attack:47,defense:24,role:"bruiser"}]]},
 "rift-heart":{waves:[[{id:"rift-cultist",name:"Служитель разлома",hp:285,attack:38,defense:18,role:"caster"},{id:"rift-guardian",name:"Страж разлома",hp:350,attack:42,defense:22,role:"bruiser"}],[{id:"rift-oracle",name:"Оракул пустоты",hp:310,attack:35,defense:18,role:"support"},{id:"rift-heart-boss",name:"Сердце Предела",hp:760,attack:52,defense:27,role:"bruiser"}]]}
};
export function hasEncounter(encounterId:string){return Object.prototype.hasOwnProperty.call(ENCOUNTERS,encounterId);}
export function encounterPreview(encounterId:string){return ENCOUNTERS[encounterId]?.waves[0]??[];}
function alive(s:BattleState,side:Side){return s.units.filter(u=>u.side===side&&u.alive)}
function note(s:BattleState,message:string){s.log.unshift(message);s.log=s.log.slice(0,18)}
function get(s:BattleState,id:string){const u=s.units.find(x=>x.id===id);if(!u)throw new Error("Цель не найдена");return u}
function makeEnemy(e:{id:string;name:string;hp:number;attack:number;defense:number;role:Unit["role"]}):Unit{return {...e,side:"enemies",maxHp:e.hp,guardTurns:0,burnTurns:0,burnDamage:0,marked:false,alive:true,shield:0,stunned:false,chargeTurns:0,chargeTargetId:null,skillCooldown:0,tauntTurns:0};}
export function createBattle(party:HeroId[],encounterId="forest-path",classes:Partial<Record<HeroId,string>>={}):BattleState{
 if(party.length!==3||new Set(party).size!==3||party.some(id=>!HEROES.some(h=>h.id===id)))throw new Error("Выберите ровно трёх разных героинь");
 const encounter=ENCOUNTERS[encounterId];
 if(!encounter)throw new Error(`Неизвестное сражение: ${encounterId}`);
 const heroes=party.map(id=>{const h=HEROES.find(x=>x.id===id)!;return {id:h.id,name:h.name,side:"heroes" as const,hp:h.hp,maxHp:h.hp,attack:h.attack,defense:h.defense,guardTurns:0,burnTurns:0,burnDamage:0,marked:false,alive:true,shield:0,stunned:false,chargeTurns:0,chargeTargetId:null,skillCooldown:0,tauntTurns:0,role:"bruiser" as const};});
 return {units:[...heroes,...encounter.waves[0]!.map(makeEnemy)],party:[...party],classes:{...DEFAULT_CLASS_IDS,...classes},activeIndex:0,turn:1,rage:0,phase:"heroes",log:["Отряд выходит на лесную тропу. Внимательно следите за намерениями противников."],acted:[],wave:1,waveCount:encounter.waves.length,potions:2,potionInventory:{healing:2,rage:0,team:0},potionsUsed:[],defeated:0,initialHp:heroes.reduce((n,h)=>n+h.hp,0),encounterId};
}
function hit(s:BattleState,source:Unit,target:Unit,raw:number){
 const bonus=target.marked?Math.round(raw*.35):0;const guarded=target.guardTurns>0;
 const amount=Math.max(1,Math.floor(raw+bonus-target.defense-(guarded?Math.ceil(raw*.55):0)));
 target.marked=false;const absorbed=Math.min(target.shield,amount);target.shield-=absorbed;
 const dealt=amount-absorbed;target.hp=Math.max(0,target.hp-dealt);target.alive=target.hp>0;
 note(s,absorbed? `${source.name} наносит ${target.name} ${dealt} урона (щит поглотил ${absorbed}).`:`${source.name} наносит ${target.name} ${dealt} урона.`);
 if(!target.alive){s.defeated++;note(s,`${target.name} повержен.`);}
 return dealt;
}
function allEnemies(s:BattleState){return alive(s,"enemies");}
function nextWave(s:BattleState){
 const encounter=ENCOUNTERS[s.encounterId];
 if(!encounter)throw new Error(`Неизвестное сражение: ${s.encounterId}`);
 if(s.wave>=s.waveCount){s.phase="victory";note(s,"Победа! Последняя волна повержена.");return;}
 s.wave++;const enemies=encounter.waves[s.wave-1]!.map(makeEnemy);s.units.push(...enemies);
 note(s,`ВОЛНА ${s.wave} / ${s.waveCount}. Из чащи выходят новые противники!`);
 s.acted=[];s.activeIndex=0;s.phase="heroes";
}
function enemyPhase(s:BattleState){
 for(const e of alive(s,"enemies"))if(e.burnTurns>0){e.hp=Math.max(0,e.hp-e.burnDamage);e.burnTurns--;s.rage=Math.min(100,s.rage+5);note(s,`${e.name} получает ${e.burnDamage} урона от горения.`);if(e.hp===0){e.alive=false;s.defeated++;}}
 if(allEnemies(s).length===0){nextWave(s);return;}
 for(const enemy of alive(s,"enemies")){
  const heroes=alive(s,"heroes");if(!heroes.length)break;
  if(enemy.stunned){enemy.stunned=false;if(enemy.chargeTurns>0){enemy.chargeTurns=0;enemy.chargeTargetId=null;note(s,enemy.name+" теряет накопленный заряд: подготовленная атака прервана.");}else note(s,enemy.name+" пропускает ход: оглушён.");continue;}
  const target=heroes.find(h=>h.id===enemy.chargeTargetId&&h.alive)??heroes.find(h=>h.tauntTurns>0)??(enemy.role==="caster"?heroes.find(h=>h.id==="healer"||h.id==="mage")??heroes.reduce((a,b)=>a.hp/a.maxHp<=b.hp/b.maxHp?a:b):heroes.reduce((a,b)=>a.hp/a.maxHp<=b.hp/b.maxHp?a:b));
  if(enemy.role==="support"){
   const wounded=alive(s,"enemies").filter(e=>e.id!==enemy.id&&e.hp<e.maxHp).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
   if(wounded){const heal=Math.min(30,wounded.maxHp-wounded.hp);wounded.hp+=heal;wounded.shield+=12;note(s,enemy.name+" лечит "+wounded.name+" на "+heal+" и создаёт щит 12.");continue;}
   const protectedAlly=alive(s,"enemies").filter(e=>e.id!==enemy.id).sort((a,b)=>b.attack-a.attack)[0];
   if(protectedAlly){protectedAlly.shield+=14;note(s,enemy.name+" укрывает "+protectedAlly.name+" эфирным барьером: щит 14.");continue;}
  }
  let raw=enemy.attack;
  if(enemy.role==="caster"){
   if(enemy.chargeTurns===0){enemy.chargeTurns=1;enemy.chargeTargetId=target.id;note(s,enemy.name+" начинает заряжать пронзающий выстрел по "+target.name+"!");continue;}
   raw=Math.floor(raw*2);enemy.chargeTurns=0;enemy.chargeTargetId=null;note(s,enemy.name+" выпускает заряженный выстрел!");
  }
  const amount=Math.max(1,Math.floor(raw-target.defense-(target.guardTurns>0?Math.ceil(raw*.55):0)));
  const absorbed=Math.min(target.shield,amount);target.shield-=absorbed;const dealt=amount-absorbed;
  target.hp=Math.max(0,target.hp-dealt);target.alive=target.hp>0;if(target.guardTurns>0)target.guardTurns--;if(target.tauntTurns>0)target.tauntTurns--;
  s.rage=Math.min(100,s.rage+8);note(s,`${enemy.name} атакует ${target.name}: ${dealt} урона.`);
  if(!target.alive)note(s,`${target.name} теряет сознание!`);
 }
 if(alive(s,"heroes").length===0){s.phase="defeat";note(s,"Отряд пал. Подготовьте другую тактику и попробуйте снова.");return;}
 for(const h of s.units.filter(u=>u.side==="heroes"&&u.skillCooldown>0))h.skillCooldown--;
 s.turn++;s.acted=[];s.potionsUsed=[];s.activeIndex=s.party.findIndex(id=>get(s,id).alive);s.phase="heroes";
}
function finishHeroAction(s:BattleState,heroId:HeroId){
 if(allEnemies(s).length===0){nextWave(s);return;}
 s.acted.push(heroId);
 for(let offset=1;offset<=s.party.length;offset++){
  const next=(s.activeIndex+offset)%s.party.length;
  const id=s.party[next]!;
  if(get(s,id).alive&&!s.acted.includes(id)){s.activeIndex=next;return;}
 }
 s.phase="enemies";enemyPhase(s);
}
export function act(s:BattleState,heroId:HeroId,action:HeroAction,targetId:string){
 if(s.phase!=="heroes")throw new Error("Сейчас нельзя действовать");
 const expected=currentHero(s);
 if(expected!==heroId)throw new Error("Сейчас ход другой героини");
 const hero=get(s,heroId);if(!hero.alive)throw new Error("Героиня не может действовать");
 const target=get(s,targetId);if(!target.alive)throw new Error("Эта цель уже повержена");
 if(action==="attack"){
  if(target.side!=="enemies")throw new Error("Для атаки выберите врага");hit(s,hero,target,hero.attack);s.rage=Math.min(100,s.rage+8);
 }else if(action==="skill"){
  if(hero.skillCooldown>0)throw new Error("Умение ещё перезаряжается");
  const classId=s.classes[heroId]??DEFAULT_CLASS_IDS[heroId];
  const enemies=allEnemies(s),team=alive(s,"heroes");
  const enemyOnly=()=>{if(target.side!=="enemies")throw new Error("Выберите врага");};
  const allyOnly=()=>{if(target.side!=="heroes")throw new Error("Выберите союзницу");};
  const heal=(unit:Unit,amount:number)=>{const actual=Math.min(amount,unit.maxHp-unit.hp);unit.hp+=actual;unit.alive=unit.hp>0;return actual;};
  const strike=(ratio:number,ignoreDefense=0)=>{enemyOnly();const defense=target.defense;target.defense=Math.max(0,defense-ignoreDefense);const dealt=hit(s,hero,target,Math.floor(hero.attack*ratio));target.defense=defense;return dealt;};
  const burn=(unit:Unit,turns:number,damage:number)=>{unit.burnTurns=Math.max(unit.burnTurns,turns);unit.burnDamage=Math.max(unit.burnDamage,damage);};
  const buffTeam=(ratio:number)=>team.forEach(u=>{u.attack=Math.round(u.attack*(1+ratio));});
  switch(classId){
   case "knight": allyOnly();strikeToAlly();break;
   case "guardian": allyOnly();team.forEach(u=>{u.guardTurns=Math.max(u.guardTurns,2);u.shield+=18;});note(s,"Стена щитов защищает весь отряд.");break;
   case "duelist": enemyOnly();hit(s,hero,target,Math.floor(hero.attack*.75));if(target.alive)hit(s,hero,target,Math.floor(hero.attack*.75));break;
   case "paladin":{const dealt=strike(1.2);const wounded=team.sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];if(wounded)heal(wounded,Math.floor(dealt*.4));break;}
   case "commander": allyOnly();buffTeam(.15);note(s,"Боевой приказ усиливает атаку отряда.");break;
   case "rune-knight":{strike(.9);if(target.alive){target.attack=Math.floor(target.attack*.7);note(s,target.name+" ослаблен руной.");}break;}
   case "pyromancer":strike(1.3);if(target.alive){burn(target,3,10);note(s,`${target.name} охвачен пламенем: 10 урона в конце хода врагов.`);}break;
   case "cryomancer":strike(.85);if(target.alive){target.stunned=true;target.attack=Math.floor(target.attack*.8);}break;
   case "thunderlord":enemyOnly();hit(s,hero,target,hero.attack);enemies.filter(e=>e.id!==target.id).forEach(e=>hit(s,hero,e,Math.floor(hero.attack*.6)));break;
   case "arcanist":strike(1.6,Math.ceil(target.defense*.65));break;
   case "spatial-mage":allyOnly();target.shield+=35;target.guardTurns=Math.max(target.guardTurns,1);break;
   case "necromancer":{const dealt=strike(1);heal(hero,Math.floor(dealt*.5));break;}
   case "priestess":allyOnly();heal(target,42);target.burnTurns=0;break;
   case "druid":strike(.8);if(target.alive)burn(target,3,7);team.forEach(u=>heal(u,12));break;
   case "purifier":allyOnly();team.forEach(u=>{u.burnTurns=0;u.stunned=false;heal(u,18);});break;
   case "spirit-medium":allyOnly();team.forEach(u=>{u.shield+=22;});break;
   case "bard":allyOnly();team.forEach(u=>heal(u,20));buffTeam(.12);break;
   case "witch":strike(1.1);if(target.alive){burn(target,3,9);target.attack=Math.floor(target.attack*.8);}break;
   case "sniper":strike(1.9);break;
   case "trapper":strike(.7);if(target.alive)target.stunned=true;break;
   case "assassin":{const ratio=target.hp/target.maxHp<.5?2.1:1.5;strike(ratio);break;}
   case "poisoner":strike(.8);if(target.alive)burn(target,3,13);break;
   case "saboteur":enemyOnly();target.shield=0;target.guardTurns=0;strike(.9);break;
   case "tactician":enemyOnly();target.marked=true;team.forEach(u=>u.attack=Math.round(u.attack*1.1));break;
   case "crusher":strike(1.8,Math.ceil(target.defense*.75));break;
   case "flurry":enemyOnly();for(let i=0;i<3&&target.alive;i++)hit(s,hero,target,Math.floor(hero.attack*.65));break;
   case "berserker":strike(1.2+Math.max(0,1-hero.hp/hero.maxHp)*.9);break;
   case "executioner":strike(target.hp/target.maxHp<.3?2.8:1.4);break;
   case "hunter":strike(1);if(target.alive)target.marked=true;break;
   case "blood-fighter":{const dealt=strike(1.1);heal(hero,Math.floor(dealt*.35));break;}
   default:throw new Error("Для выбранного подкласса ещё не настроено умение");
  }
  hero.skillCooldown=2;
  function strikeToAlly(){target.guardTurns=2;target.tauntTurns=2;target.shield+=22;note(s,hero.name+" принимает стойку рыцаря и прикрывает "+target.name+".");}
  s.rage=Math.min(100,s.rage+6);
 }else{
  if(s.rage<100)throw new Error("Перец ярости ещё не заполнен");
  s.rage=0;
  if(heroId==="warrior"){for(const h of alive(s,"heroes")){h.guardTurns=2;h.shield+=18;}note(s,"Боевой приказ! Весь отряд защищён.");}
  if(heroId==="mage"){for(const e of allEnemies(s))hit(s,hero,e,48);}
  if(heroId==="healer"){for(const h of alive(s,"heroes")){const amount=Math.min(42,h.maxHp-h.hp);h.hp+=amount;h.burnTurns=0;}note(s,"Благословение восстанавливает отряд и снимает горение.");}
  if(heroId==="rogue"){for(const e of allEnemies(s))hit(s,hero,e,32);}
  if(heroId==="beast"){const e=allEnemies(s).sort((a,b)=>b.hp-a.hp)[0];if(e){hit(s,hero,e,66);e.attack=Math.max(4,e.attack-5);note(s,`${e.name} ослаблен.`);}}
  note(s,`${hero.name} направляет Перец ярости!`);s.rage=0;
 }
 finishHeroAction(s,heroId);
}
export function usePotion(s:BattleState,heroId:HeroId,kind:PotionKind){
 if(s.phase!=="heroes"||currentHero(s)!==heroId)throw new Error("Зелье можно использовать только в ход героини");
 if(s.potionsUsed.includes(heroId))throw new Error("Эта героиня уже использовала зелье в этом раунде");
 if((s.potionInventory?.[kind]??0)<=0)throw new Error("Этого зелья нет в запасе");
 const hero=get(s,heroId);
 if(kind==="healing"){const healed=Math.min(45,hero.maxHp-hero.hp);if(healed===0)throw new Error("Здоровье уже полное");hero.hp+=healed;note(s,`${hero.name} выпивает отвар живицы: +${healed} HP.`);}
 else if(kind==="rage"){const before=s.rage;s.rage=Math.min(100,s.rage+35);note(s,`Эфирный тоник: шкала ярости увеличена на ${s.rage-before}.`);}
 else{const team=alive(s,"heroes");const total=team.reduce((sum,u)=>sum+Math.min(28,u.maxHp-u.hp),0);if(total===0)throw new Error("Здоровье отряда уже полное");team.forEach(u=>u.hp=Math.min(u.maxHp,u.hp+28));note(s,`Эликсир сплочения восстанавливает отряду ${total} HP.`);}
 s.potionInventory[kind]--;s.potions=Math.max(0,s.potionInventory.healing+s.potionInventory.rage+s.potionInventory.team);s.potionsUsed.push(heroId);
}
export function currentHero(s:BattleState){
 for(let offset=0;offset<s.party.length;offset++){
  const index=(s.activeIndex+offset)%s.party.length;
  const id=s.party[index]!;
  if(get(s,id).alive&&!s.acted.includes(id))return id;
 }
 return null;
}
export function enemyIntent(s:BattleState,enemy:Unit){
 if(enemy.role==="support")return alive(s,"enemies").some(e=>e.id!==enemy.id&&e.hp<e.maxHp)?"Лечение + щит союзнику":"Ожидание";
 if(enemy.role==="caster"){const target=enemy.chargeTargetId?alive(s,"heroes").find(h=>h.id===enemy.chargeTargetId):undefined;return enemy.chargeTurns>0?"Заряженный выстрел · "+(target?.name??"цель сменится")+" · опасно":"Прицеливание · следующий выстрел усилен";}
 const heroes=alive(s,"heroes");if(!heroes.length)return "Нет цели";
 const t=heroes.reduce((a,b)=>a.hp/a.maxHp<=b.hp/b.maxHp?a:b);
 return `Удар по ${t.name} · ~${Math.max(1,enemy.attack-t.defense)} урона`;
}
export function battleStars(s:BattleState){
 const heroes=alive(s,"heroes");const ratio=heroes.reduce((n,h)=>n+h.hp,0)/Math.max(1,s.initialHp);
 return ratio>=.72&&s.turn<=4?3:ratio>=.4?2:1;
}
export function resetBattle(party:HeroId[],encounterId="forest-path",classes:Partial<Record<HeroId,string>>={}){return createBattle(party,encounterId,classes);}
