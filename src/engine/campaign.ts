import type {HeroId} from "./battle";
export interface Gear {id:string;name:string;slot:"weapon"|"offhand";heroineId?:HeroId;attack?:number;health?:number;defense?:number}
export interface GameSave {
 version:number;unlockedNode:number;clearedNodes:string[];coins:number;materials:{ore:number;wood:number;herbs:number};
 potions:number;party:HeroId[];subclasses:Record<HeroId,string>;gear:Record<HeroId,{weapon:string|null;offhand:string|null}>;
 inventory:string[];bestStars:Record<string,number>;
}
export const DEFAULT_SAVE:GameSave={version:1,unlockedNode:1,clearedNodes:[],coins:30,materials:{ore:12,wood:10,herbs:8},potions:2,party:["warrior","mage","healer"],subclasses:{warrior:"knight",mage:"mage",healer:"priestess",rogue:"trickster",beast:"berserker"},gear:{warrior:{weapon:null,offhand:null},mage:{weapon:null,offhand:null},healer:{weapon:null,offhand:null},rogue:{weapon:null,offhand:null},beast:{weapon:null,offhand:null}},inventory:[],bestStars:{}};
export const NODES=[
 {id:"forest-path",index:1,name:"Лесная тропа",area:"Зелёные равнины",kind:"Сражение",description:"Порчёные звери появились у старого тракта.",reward:"Руда ×3 · Древесина ×2",encounter:"forest-path"},
 {id:"mossy-bridge",index:2,name:"Мшистый мост",area:"Забытый лес",kind:"Битва с волнами",description:"Шаман собирает заражённых существ у переправы.",reward:"Руда ×4 · Травы ×3",encounter:"mossy-bridge"},
 {id:"old-mill",index:3,name:"Старая мельница",area:"Забытый лес",kind:"Испытание",description:"В глубине леса проснулся источник скверны.",reward:"Руда ×6 · Эфирный осколок",encounter:"old-mill"},
 {id:"watchtower",index:4,name:"Сторожевая башня",area:"Северный тракт",kind:"Элитный бой",description:"Последний дозорный не вернулся с поста.",reward:"Редкие материалы",encounter:"watchtower"},
 {id:"infected-grove",index:5,name:"Заражённая чаща",area:"Сердце Забытого леса",kind:"Тактическое испытание",description:"Шаман поддерживает стаю, а корневые паразиты готовят пробивающие залпы.",reward:"Руда ×7 · Травы ×4",encounter:"infected-grove"},
 {id:"ether-well",index:6,name:"Эфирный колодец",area:"Старые руины",kind:"Серия сражений",description:"Два заклинателя охраняют источник, пока стражи восстанавливают их защиту.",reward:"Руда ×8 · Древесина ×5",encounter:"ether-well"},
 {id:"boundary-gate",index:7,name:"Застава Предела",area:"Северный тракт",kind:"Босс",description:"Послушники удерживают проход, пока древний страж накапливает силу.",reward:"Редкий эфирный материал",encounter:"boundary-gate"}
] as const;
export const SUBCLASSES:Record<HeroId,{id:string;name:string;description:string}[]> = {
 warrior:[["knight","Рыцарь","Надёжная защита выбранной союзницы"],["guardian","Страж","Щиты и прикрытие всего отряда"],["samurai","Самурай","Серия быстрых ударов"],["paladin","Паладин","Защита и восстановление"],["avenger","Мститель","Сильнее при низком здоровье"],["stone-guard","Каменный страж","Тяжёлая броня и стойкость"]].map(([id,name,description])=>({id,name,description})),
 mage:[["mage","Маг","Стихийный урон по области"],["thunderbird","Громовержец","Молнии и ответный урон"],["rainbird","Дождевик","Ослабление и очищение"],["wizard","Волшебник","Цепные заклинания"],["illusionist","Иллюзионист","Точечный магический урон"],["stormcaller","Призыватель бури","Усиление урона по группе"]].map(([id,name,description])=>({id,name,description})),
 healer:[["priestess","Жрица","Сильное лечение"],["druid","Друид","Лечение и природные эффекты"],["princess","Принцесса","Защитные благословения"],["bard","Бард","Поддержка и усиление"],["cleric","Попадья","Снятие негативных эффектов"],["witch","Ведьма","Яды и проклятия"]].map(([id,name,description])=>({id,name,description})),
 rogue:[["trickster","Ловкач","Хитрость и снятие усилений"],["rogue","Жулик","Метки и точечный урон"],["spy","Шпион","Контроль и ослабление"],["marksman","Стрелок","Сильная дальняя атака"],["treasure-hunter","Свинопыт","Награды и добыча"],["hunter","Охотник","Охота на отмеченную цель"]].map(([id,name,description])=>({id,name,description})),
 beast:[["berserker","Берсерк","Урон и натиск"],["raider","Рейдер","Серия атак"],["breaker","Сокрушитель","Пробивание защиты"],["warden","Хранитель","Выживание в затяжном бою"],["duelist","Дуэлянт","Усиление против одной цели"],["predator","Хищник","Добивание ослабленных врагов"]].map(([id,name,description])=>({id,name,description}))
};
export const GEAR:Gear[]=[
 {id:"bronze-sword",name:"Клинок Аурелии",slot:"weapon",heroineId:"warrior",attack:5},
 {id:"ether-staff",name:"Эфирный жезл Миры",slot:"weapon",heroineId:"mage",attack:8},
 {id:"healing-staff",name:"Посох Селены",slot:"weapon",heroineId:"healer",attack:5},
 {id:"hunter-bow",name:"Лук Лианны",slot:"weapon",heroineId:"rogue",attack:7},
 {id:"tiger-claws",name:"Боевые когти Тигрицы",slot:"weapon",heroineId:"beast",attack:9},
 {id:"oak-buckler",name:"Дубовый щит",slot:"offhand",health:18,defense:2},
 {id:"iron-charm",name:"Железный оберег",slot:"offhand",health:12,defense:4}
];
export function loadSave():GameSave{
 try{const raw=localStorage.getItem("esterion-save-v1");if(!raw)return structuredClone(DEFAULT_SAVE);const parsed=JSON.parse(raw) as GameSave;if(parsed.version!==1) return structuredClone(DEFAULT_SAVE);return {...structuredClone(DEFAULT_SAVE),...parsed,materials:{...DEFAULT_SAVE.materials,...parsed.materials},gear:{...DEFAULT_SAVE.gear,...parsed.gear}};}catch{return structuredClone(DEFAULT_SAVE);}
}
export function saveGame(save:GameSave){localStorage.setItem("esterion-save-v1",JSON.stringify(save));}
export function rewardNode(save:GameSave,nodeId:string,stars:number){
 const node=NODES.find(n=>n.id===nodeId);if(!node)return;
 if(save.clearedNodes.includes(nodeId)){save.bestStars[nodeId]=Math.max(save.bestStars[nodeId]??0,stars);return;}
 save.clearedNodes.push(nodeId);save.unlockedNode=Math.max(save.unlockedNode,node.index+1);save.bestStars[nodeId]=Math.max(save.bestStars[nodeId]??0,stars);
 save.coins+=node.index===1?18:node.index===2?26:35;
 save.materials.ore+=node.index===1?3:node.index===2?4:6;
 save.materials.wood+=node.index===1?2:1;save.materials.herbs+=node.index===2?3:1;
 save.potions+=1;
}
export function craft(save:GameSave,recipe:string){
 const weaponRecipes:Record<string,{ore:number;wood:number}>={
  "bronze-sword":{ore:8,wood:3},"ether-staff":{ore:5,wood:5},
  "healing-staff":{ore:6,wood:4},"hunter-bow":{ore:4,wood:7},"tiger-claws":{ore:9,wood:2}
 };
 const weaponCost=weaponRecipes[recipe];
 if(weaponCost){
  if(save.inventory.includes(recipe))throw new Error("Это оружие уже создано");
  if(save.materials.ore<weaponCost.ore||save.materials.wood<weaponCost.wood)throw new Error("Недостаточно материалов");
  save.materials.ore-=weaponCost.ore;save.materials.wood-=weaponCost.wood;save.inventory.push(recipe);
 }
 else if(recipe==="oak-buckler"){if(save.inventory.includes(recipe))throw new Error("Этот предмет уже создан");if(save.materials.ore<4||save.materials.wood<5)throw new Error("Недостаточно материалов");save.materials.ore-=4;save.materials.wood-=5;save.inventory.push("oak-buckler");}
 else if(recipe==="healing-potion"){if(save.materials.herbs<4)throw new Error("Недостаточно трав");save.materials.herbs-=4;save.potions+=2;}
 else throw new Error("Неизвестный рецепт");
}
export function equip(save:GameSave,hero:HeroId,gearId:string){
 const item=GEAR.find(g=>g.id===gearId);if(!item||!save.inventory.includes(gearId))throw new Error("Предмет недоступен");
 if(item.slot==="weapon"&&item.heroineId!==hero)throw new Error("Это оружие предназначено для другой героини");
 save.gear[hero][item.slot]=gearId;
}
