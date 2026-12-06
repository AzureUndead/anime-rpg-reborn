export type HeroId = "warrior" | "mage" | "healer" | "rogue" | "beast";
export type Side = "heroes" | "enemies";
export interface Unit {
  id: string; name: string; side: Side; hp: number; maxHp: number; attack: number; defense: number;
  guardTurns: number; burnTurns: number; burnDamage: number; marked: boolean; alive: boolean;
}
export interface BattleState {
  units: Unit[]; party: HeroId[]; activeIndex: number; turn: number; rage: number;
  phase: "heroes" | "enemies" | "victory" | "defeat"; log: string[]; acted: string[];
}
export type HeroAction = "attack" | "skill" | "rage";
export const HEROES: {id:HeroId;name:string;role:string;tagline:string;skill:string;skillText:string;hp:number;attack:number;defense:number;rage:string}[] = [
  {id:"warrior",name:"Аурелия",role:"Воительница",tagline:"Защита и контроль",skill:"Стойка стража",skillText:"Снижает следующий полученный урон выбранной союзницы на 60%",hp:150,attack:24,defense:13,rage:"Боевой приказ: вся команда получает щит"},
  {id:"mage",name:"Мира",role:"Чародейка",tagline:"Магия и урон по области",skill:"Огненная печать",skillText:"Наносит урон и поджигает цель на 2 хода",hp:94,attack:30,defense:5,rage:"Метеор: мощный удар по всем врагам"},
  {id:"healer",name:"Селена",role:"Целительница",tagline:"Лечение и поддержка",skill:"Живительный свет",skillText:"Восстанавливает выбранной союзнице 38 здоровья",hp:118,attack:17,defense:8,rage:"Благословение: лечит всю команду"},
  {id:"rogue",name:"Лианна",role:"Следопыт",tagline:"Метки и точечный урон",skill:"Охотничья метка",skillText:"Помечает врага: следующая атака по нему наносит +18 урона",hp:106,attack:26,defense:7,rage:"Шквал стрел: атакует всех врагов"},
  {id:"beast",name:"Тигрица",role:"Зверолюдка",tagline:"Натиск и разрушение",skill:"Разрывающий выпад",skillText:"Наносит цели 1.65× урона атаки",hp:132,attack:29,defense:9,rage:"Звериный рёв: тяжёлый удар и ослабление врагов"}
];
const ENEMIES = [
  {id:"wolf",name:"Порченый волк",hp:116,attack:18,defense:5,emoji:"🐺"},
  {id:"shaman",name:"Лесной шаман",hp:86,attack:14,defense:3,emoji:"🧙"}
];
const clone = <T>(value:T):T => JSON.parse(JSON.stringify(value)) as T;
export function createBattle(party:HeroId[]):BattleState {
  if(party.length!==3 || new Set(party).size!==3) throw new Error("Выберите ровно трёх разных героинь");
  const heroes=party.map(id=>{const h=HEROES.find(x=>x.id===id)!;return {id:h.id,name:h.name,side:"heroes" as const,hp:h.hp,maxHp:h.hp,attack:h.attack,defense:h.defense,guardTurns:0,burnTurns:0,burnDamage:0,marked:false,alive:true}});
  const enemies=ENEMIES.map(e=>({...e,side:"enemies" as const,maxHp:e.hp,guardTurns:0,burnTurns:0,burnDamage:0,marked:false,alive:true}));
  return {units:[...heroes,...enemies],party:[...party],activeIndex:0,turn:1,rage:0,phase:"heroes",log:["На тропе Эстериона появились порчёные твари. Команда готова к бою."],acted:[]};
}
function note(s:BattleState,message:string){s.log.unshift(message);s.log=s.log.slice(0,12)}
function get(s:BattleState,id:string){const u=s.units.find(x=>x.id===id);if(!u)throw new Error("Цель не найдена");return u}
function alive(s:BattleState,side:Side){return s.units.filter(u=>u.side===side&&u.alive)}
function hit(s:BattleState,source:Unit,target:Unit,raw:number){
  const marked=target.marked;const amount=Math.max(1,Math.floor(raw-target.defense+(marked?18:0)));
  target.marked=false;target.hp=Math.max(0,target.hp-amount);target.alive=target.hp>0;
  note(s,`${source.name} наносит ${target.name} ${amount} урона.`);
  if(!target.alive)note(s,`${target.name} повержен.`);
  return amount;
}
function finishHeroAction(s:BattleState){
  if(alive(s,"enemies").length===0){s.phase="victory";note(s,"Победа! Тропа снова безопасна.");return;}
  s.acted.push(s.units.find(u=>u.side==="heroes"&&u.id===s.party[s.activeIndex])?.id??"");
  const next=s.party.findIndex((id,i)=>i>s.activeIndex&&get(s,id).alive&&!s.acted.includes(id));
  if(next>=0){s.activeIndex=next;return;}
  s.phase="enemies";
  enemyPhase(s);
}
function enemyPhase(s:BattleState){
  // Damage-over-time resolves before enemies act.
  for(const e of alive(s,"enemies"))if(e.burnTurns>0){e.hp=Math.max(0,e.hp-e.burnDamage);e.burnTurns--;note(s,`${e.name} получает ${e.burnDamage} урона от ожога.`);if(e.hp===0)e.alive=false;}
  for(const enemy of alive(s,"enemies")){
    const heroes=alive(s,"heroes");if(!heroes.length)break;
    // The intent shown in the UI is the same target used here.
    const target=heroes.reduce((a,b)=>a.hp/a.maxHp<=b.hp/b.maxHp?a:b);
    const guarded=target.guardTurns>0;const amount=Math.max(1,Math.floor(enemy.attack-target.defense-(guarded?Math.ceil(enemy.attack*.6):0)));
    target.hp=Math.max(0,target.hp-amount);target.alive=target.hp>0;if(target.guardTurns>0)target.guardTurns--;
    note(s,`${enemy.name} атакует ${target.name}: ${amount} урона${guarded?" (щит поглотил часть удара)":""}.`);
  }
  if(alive(s,"heroes").length===0){s.phase="defeat";note(s,"Отряд пал. Подготовьте другую тактику и попробуйте снова.");return;}
  s.turn++;s.acted=[];s.activeIndex=s.party.findIndex(id=>get(s,id).alive);s.phase="heroes";
  for(const h of alive(s,"heroes"))if(h.guardTurns>0)h.guardTurns--;
}
export function act(s:BattleState,heroId:HeroId,action:HeroAction,targetId:string){
  if(s.phase!=="heroes")throw new Error("Сейчас нельзя действовать");
  const expected=s.party.find(id=>get(s,id).alive&&!s.acted.includes(id));
  if(expected!==heroId)throw new Error("Сейчас ход другой героини");
  const hero=get(s,heroId);if(!hero.alive)throw new Error("Героиня не может действовать");
  const target=get(s,targetId);if(!target.alive)throw new Error("Эта цель уже повержена");
  if(action==="attack"){
    if(target.side!=="enemies")throw new Error("Для атаки выберите врага");
    hit(s,hero,target,hero.attack);s.rage=Math.min(100,s.rage+22);
  } else if(action==="skill"){
    if(heroId==="warrior"){if(target.side!=="heroes")throw new Error("Выберите союзницу для защиты");target.guardTurns=2;note(s,`${hero.name} прикрывает ${target.name} защитной стойкой.`);}
    if(heroId==="mage"){if(target.side!=="enemies")throw new Error("Выберите врага");hit(s,hero,target,hero.attack+12);if(target.alive){target.burnTurns=2;target.burnDamage=8;note(s,`${target.name} горит!`);}}
    if(heroId==="healer"){if(target.side!=="heroes")throw new Error("Выберите союзницу");const healed=Math.min(38,target.maxHp-target.hp);target.hp+=healed;note(s,`${hero.name} восстанавливает ${target.name} ${healed} здоровья.`);}
    if(heroId==="rogue"){if(target.side!=="enemies")throw new Error("Выберите врага");target.marked=true;note(s,`${target.name} помечен. Следующая атака нанесёт дополнительный урон.`);}
    if(heroId==="beast"){if(target.side!=="enemies")throw new Error("Выберите врага");hit(s,hero,target,Math.floor(hero.attack*1.65));}
    s.rage=Math.min(100,s.rage+12);
  } else {
    if(s.rage<100)throw new Error("Шкала ярости ещё не заполнена");
    s.rage=0;
    if(heroId==="warrior"){for(const h of alive(s,"heroes"))h.guardTurns=2;note(s,"Боевой приказ! Весь отряд укрыт защитой.");}
    if(heroId==="mage"){for(const e of alive(s,"enemies"))hit(s,hero,e,48);}
    if(heroId==="healer"){for(const h of alive(s,"heroes")){const amount=Math.min(42,h.maxHp-h.hp);h.hp+=amount;note(s,`${h.name} восстановлено ${amount} здоровья.`);}}
    if(heroId==="rogue"){for(const e of alive(s,"enemies"))hit(s,hero,e,32);}
    if(heroId==="beast"){const e=alive(s,"enemies").sort((a,b)=>b.hp-a.hp)[0];if(e){hit(s,hero,e,66);e.attack=Math.max(4,e.attack-5);note(s,`${e.name} теряет 5 силы атаки.`);}}
    note(s,`${hero.name} использует ярость!`);
  }
  if(alive(s,"enemies").length===0){s.phase="victory";note(s,"Победа! Враги отступили.");return;}
  finishHeroAction(s);
}
export function currentHero(s:BattleState){return s.party.find(id=>get(s,id).alive&&!s.acted.includes(id))??null;}
export function enemyIntent(s:BattleState,enemy:Unit){const heroes=alive(s,"heroes");if(!heroes.length)return "Нет цели";const t=heroes.reduce((a,b)=>a.hp/a.maxHp<=b.hp/b.maxHp?a:b);return `Атакует ${t.name} · ~${Math.max(1,enemy.attack-t.defense)} урона`;}
export function previewTarget(s:BattleState,id:string){return s.units.find(u=>u.id===id);}
export function resetBattle(party:HeroId[]){return createBattle(party);}
