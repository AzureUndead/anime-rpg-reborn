import type {HeroId} from "./battle";
export interface Gear {id:string;name:string;slot:"weapon"|"offhand";heroineId?:HeroId;attack?:number;health?:number;defense?:number;ore:number;wood:number;herbs:number;blueprintCost:number;workshopNode:string}
export interface GameSave {
 version:number;unlockedNode:number;forgeLevel:number;cauldronLevel:number;alchemyIngredients:{vials:number;water:number;berries:number;roots:number};potionStock:{healing:number;rage:number;team:number};unlockedAlchemy:string[];blueprints:string[];gearStars:Record<string,number>;clearedNodes:string[];coins:number;materials:{ore:number;wood:number;herbs:number};
 potions:number;party:HeroId[];subclasses:Record<HeroId,string>;gear:Record<HeroId,{weapon:string|null;offhand:string|null}>;
 inventory:string[];bestStars:Record<string,number>;
}
export const DEFAULT_SAVE:GameSave={version:3,unlockedNode:1,forgeLevel:1,cauldronLevel:1,alchemyIngredients:{vials:6,water:6,berries:4,roots:3},potionStock:{healing:2,rage:0,team:0},unlockedAlchemy:["healing-draught"],blueprints:["bronze-sword","oak-buckler"],gearStars:{},clearedNodes:[],coins:30,materials:{ore:12,wood:10,herbs:8},potions:2,party:["warrior","mage","healer"],subclasses:{warrior:"knight",mage:"pyromancer",healer:"priestess",rogue:"sniper",beast:"berserker"},gear:{warrior:{weapon:null,offhand:null},mage:{weapon:null,offhand:null},healer:{weapon:null,offhand:null},rogue:{weapon:null,offhand:null},beast:{weapon:null,offhand:null}},inventory:[],bestStars:{}};
export const NODES=[
 {id:"forest-path",index:1,name:"Лесная тропа",area:"Зелёные равнины",kind:"Сражение",description:"Порчёные звери появились у старого тракта.",reward:"Руда ×3 · Древесина ×2",encounter:"forest-path"},
 {id:"mossy-bridge",index:2,name:"Мшистый мост",area:"Забытый лес",kind:"Битва с волнами",description:"Шаман собирает заражённых существ у переправы.",reward:"Руда ×4 · Травы ×3",encounter:"mossy-bridge"},
 {id:"old-mill",index:3,name:"Старая мельница",area:"Забытый лес",kind:"Испытание",description:"В глубине леса проснулся источник скверны.",reward:"Руда ×6 · Эфирный осколок",encounter:"old-mill"},
 {id:"watchtower",index:4,name:"Сторожевая башня",area:"Северный тракт",kind:"Элитный бой",description:"Последний дозорный не вернулся с поста.",reward:"Редкие материалы",encounter:"watchtower"},
 {id:"infected-grove",index:5,name:"Заражённая чаща",area:"Сердце Забытого леса",kind:"Тактическое испытание",description:"Шаман поддерживает стаю, а корневые паразиты готовят пробивающие залпы.",reward:"Руда ×7 · Травы ×4",encounter:"infected-grove"},
 {id:"ether-well",index:6,name:"Эфирный колодец",area:"Старые руины",kind:"Серия сражений",description:"Два заклинателя охраняют источник, пока стражи восстанавливают их защиту.",reward:"Руда ×8 · Древесина ×5",encounter:"ether-well"},
 {id:"boundary-gate",index:7,name:"Застава Предела",area:"Северный тракт",kind:"Босс",description:"Послушники удерживают проход, пока древний страж накапливает силу.",reward:"Редкий эфирный материал",encounter:"boundary-gate"},
{id:"ashen-road",index:8,name:"Пепельный тракт",area:"Выжженные пустоши",kind:"Сражение",description:"Скверна добралась до старого торгового пути.",reward:"Руда ×10 · Уголь ×3",encounter:"ashen-road"},
 {id:"broken-aqueduct",index:9,name:"Разбитый акведук",area:"Затопленные низины",kind:"Битва с волнами",description:"Стражи шлюза не пропускают отряд к затонувшему святилищу.",reward:"Руда ×11 · Древесина ×7",encounter:"broken-aqueduct"},
 {id:"sunken-sanctum",index:10,name:"Затонувшее святилище",area:"Затопленные низины",kind:"Элитное испытание",description:"Защитники святилища используют лечение и магию глубин.",reward:"Редкие эфирные материалы",encounter:"sunken-sanctum"},
 {id:"glass-desert",index:11,name:"Стеклянная пустыня",area:"Предел раскалённых песков",kind:"Сражение с волнами",description:"Миражи скрывают опасных охотников и чудовищ.",reward:"Руда ×13 · Травы ×7",encounter:"glass-desert"},
 {id:"shattered-observatory",index:12,name:"Разрушенная обсерватория",area:"Астральное плато",kind:"Элитный бой",description:"Падшие астрономы охраняют небесный механизм.",reward:"Астральные осколки",encounter:"shattered-observatory"},
 {id:"ember-forge",index:13,name:"Горнило пепла",area:"Кузни под Пределом",kind:"Испытание",description:"Железный колосс выдерживает натиск, пока мудрецы горна усиливают его.",reward:"Закалённая руда · Эфир",encounter:"ember-forge"},
 {id:"crown-of-thorns",index:14,name:"Терновый венец",area:"Сердце скверны",kind:"Босс",description:"Королева терновника окружена жрицами и оракулами.",reward:"Реликт первого акта",encounter:"crown-of-thorns"},
 {id:"rift-heart",index:15,name:"Сердце Предела",area:"Разлом между мирами",kind:"Финальный босс акта",description:"В глубине разлома пробуждается источник заражения.",reward:"Ключ ко второму акту",encounter:"rift-heart"}
] as const;
export const SUBCLASSES:Record<HeroId,{id:string;name:string;description:string;skillName:string;skillText:string}[]> = {
 warrior:[["knight","Рыцарь","Надёжная защита выбранной союзницы","Вызов рыцаря","Прикрывает союзницу щитом и провоцирует"],["guardian","Страж","Щиты и прикрытие всего отряда","Стена щитов","Щиты и снижение урона всему отряду"],["duelist","Дуэлянт","Двойной выпад","Двойной выпад","Два быстрых удара по одной цели"],["paladin","Паладин","Защита и восстановление","Клятва света","Урон и лечение самой раненой союзницы"],["commander","Командир","Усиление боевого духа отряда","Боевой приказ","Усиливает атаку всей команды"],["rune-knight","Рыцарь рун","Ослабление противника рунами","Рунная печать","Снижает атаку цели"]].map(([id,name,description,skillName,skillText])=>({id,name,description,skillName,skillText})),
 mage:[["pyromancer","Пиромант","Огонь и урон со временем","Пылающий шар","Сильный удар и горение"],["cryomancer","Криомант","Заморозка и контроль","Ледяные оковы","Урон и оглушение"],["thunderlord","Повелитель молний","Цепные удары по группе","Цепная молния","Удар по цели и остальным врагам"],["arcanist","Арканист","Пробивающая магия","Арканный импульс","Мощный удар сквозь защиту"],["spatial-mage","Пространственный маг","Защитные пространственные барьеры","Сдвиг пространства","Сильный щит союзнице"],["necromancer","Некромант","Похищение жизненной силы","Похищение жизни","Урон и лечение за счёт врага"]].map(([id,name,description,skillName,skillText])=>({id,name,description,skillName,skillText})),
 healer:[["priestess","Жрица","Сильное лечение","Божественное исцеление","Лечит союзницу и снимает горение"],["druid","Друид","Природный урон и групповое лечение","Терновая лоза","Урон со временем и лечение команды"],["purifier","Очищающая","Снятие негативных эффектов","Очищение","Лечит и очищает весь отряд"],["spirit-medium","Медиум духов","Защитные духовные барьеры","Духовная связь","Щит всему отряду"],["bard","Бард","Музыка и усиление союзниц","Гармония арфы","Лечит и усиливает отряд"],["witch","Ведьма","Яды и проклятия","Порча","Урон, яд и ослабление врага"]].map(([id,name,description,skillName,skillText])=>({id,name,description,skillName,skillText})),
 rogue:[["sniper","Снайпер","Точный мощный выстрел из лука","Прицельный выстрел","Сильнейшая одиночная атака"],["trapper","Ловушечница","Капканы и контроль","Капкан","Урон и оглушение цели"],["assassin","Убийца","Добивание раненых целей","Удар из тени","Особенно силён по раненым врагам"],["poisoner","Отравительница","Яды и постепенный урон","Ядовитая игла","Сильный яд на несколько ходов"],["saboteur","Диверсант","Срыв защиты и усилений","Диверсия","Снимает щит и защиту врага"],["tactician","Тактик","Подготовка команды к фокусу","Тактическая метка","Помечает врага и усиливает команду"]].map(([id,name,description,skillName,skillText])=>({id,name,description,skillName,skillText})),
 beast:[["crusher","Сокрушительница","Пробивание тяжёлой брони","Сокрушительный удар","Мощный удар сквозь защиту"],["flurry","Шквал","Много быстрых ударов","Шквал когтей","Три удара по одной цели"],["berserker","Берсерк","Ярость при потере здоровья","Ярость крови","Сила зависит от потерянного здоровья"],["executioner","Палач","Казнь ослабленных врагов","Казнь","Добивающий удар по слабой цели"],["hunter","Охотница","Пометка и преследование","Звериная охота","Метка для усиленной следующей атаки"],["blood-fighter","Кровавая бойчиха","Вампиризм и натиск","Кровавый азарт","Лечится от нанесённого урона"]].map(([id,name,description,skillName,skillText])=>({id,name,description,skillName,skillText}))
};
export const GEAR:Gear[]=[
 {id:"bronze-sword",workshopNode:"forest-path",name:"Клинок Аурелии",slot:"weapon",heroineId:"warrior",attack:5,ore:8,wood:3,herbs:0,blueprintCost:12},
 {id:"ether-staff",workshopNode:"mossy-bridge",name:"Эфирный жезл Миры",slot:"weapon",heroineId:"mage",attack:8,ore:5,wood:5,herbs:2,blueprintCost:16},
 {id:"healing-staff",workshopNode:"mossy-bridge",name:"Посох Селены",slot:"weapon",heroineId:"healer",attack:5,ore:6,wood:4,herbs:3,blueprintCost:15},
 {id:"hunter-bow",workshopNode:"old-mill",name:"Лук Лианны",slot:"weapon",heroineId:"rogue",attack:7,ore:4,wood:7,herbs:0,blueprintCost:14},
 {id:"tiger-claws",workshopNode:"watchtower",name:"Боевые когти Тигрицы",slot:"weapon",heroineId:"beast",attack:9,ore:9,wood:2,herbs:0,blueprintCost:18},
 {id:"oak-buckler",workshopNode:"forest-path",name:"Дубовый щит",slot:"offhand",health:18,defense:2,ore:4,wood:5,herbs:0,blueprintCost:10},
 {id:"iron-charm",workshopNode:"mossy-bridge",name:"Железный оберег",slot:"offhand",health:12,defense:4,ore:7,wood:1,herbs:1,blueprintCost:14},
 {id:"herbal-talisman",workshopNode:"old-mill",name:"Травяной талисман",slot:"offhand",health:22,defense:1,ore:2,wood:1,herbs:6,blueprintCost:13},
 {id:"rune-pendant",workshopNode:"watchtower",name:"Рунный кулон",slot:"offhand",health:10,defense:6,ore:8,wood:0,herbs:2,blueprintCost:20},
 {id:"hunter-cloak",workshopNode:"infected-grove",name:"Плащ следопыта",slot:"offhand",health:16,defense:3,ore:1,wood:7,herbs:2,blueprintCost:17},
 {id:"ashguard-brooch",workshopNode:"ashen-road",name:"Брошь пепельного заслона",slot:"offhand",health:24,defense:5,ore:9,wood:4,herbs:2,blueprintCost:28},
 {id:"aqueduct-ward",workshopNode:"broken-aqueduct",name:"Оберег водяного узла",slot:"offhand",health:28,defense:6,ore:10,wood:5,herbs:4,blueprintCost:34},
 {id:"sanctum-seal",workshopNode:"sunken-sanctum",name:"Печать глубин",slot:"offhand",health:32,defense:7,ore:12,wood:4,herbs:6,blueprintCost:40},
 {id:"glass-mantle",workshopNode:"glass-desert",name:"Мантия стеклянных песков",slot:"offhand",health:35,defense:8,ore:14,wood:7,herbs:4,blueprintCost:46},
 {id:"astral-aegis",workshopNode:"shattered-observatory",name:"Астральная эгида",slot:"offhand",health:42,defense:9,ore:16,wood:8,herbs:7,blueprintCost:54},
 {id:"ember-heart",workshopNode:"ember-forge",name:"Сердце горна",slot:"offhand",health:48,defense:10,ore:20,wood:10,herbs:6,blueprintCost:62},
 {id:"thorn-circlet",workshopNode:"crown-of-thorns",name:"Венец корней",slot:"offhand",health:54,defense:11,ore:22,wood:12,herbs:10,blueprintCost:70},
 {id:"riftward-seal",workshopNode:"rift-heart",name:"Печать Предела",slot:"offhand",health:65,defense:13,ore:26,wood:14,herbs:12,blueprintCost:85}
];
export const WORKSHOPS=[
 {nodeId:"forest-path",name:"Кузница Старого тракта",description:"Простые клинки и надёжные щиты для начинающих искателей приключений."},
 {nodeId:"mossy-bridge",name:"Мастерская у Мшистого моста",description:"Эфирные инструменты и снаряжение поддержки."},
 {nodeId:"old-mill",name:"Ремесленная лавка Старой мельницы",description:"Снаряжение следопытов и травников."},
 {nodeId:"watchtower",name:"Оружейная Северной заставы",description:"Тяжёлые обереги и оружие для опасных походов."},
 {nodeId:"infected-grove",name:"Тайная мастерская чащи",description:"Редкие защитные изделия, созданные из материалов заражённого леса."},
 {nodeId:"ashen-road",name:"Пепельная кузня",description:"Обработайте пепельную сталь для защиты от тяжёлых ударов."},
 {nodeId:"broken-aqueduct",name:"Мастерская шлюза",description:"Защитные обереги из металла и водяных кристаллов."},
 {nodeId:"sunken-sanctum",name:"Реликварий глубин",description:"Печати, удерживающие эфирную энергию."},
 {nodeId:"glass-desert",name:"Лавка стекольщиков",description:"Плотные мантии и защитные пластины пустыни."},
 {nodeId:"shattered-observatory",name:"Астральная мастерская",description:"Эгида из осколков небесного механизма."},
 {nodeId:"ember-forge",name:"Великая кузня",description:"Снаряжение для битв с тяжёлыми противниками."},
 {nodeId:"crown-of-thorns",name:"Алтарь терновника",description:"Защитные реликвии, выкованные из корней скверны."},
 {nodeId:"rift-heart",name:"Кузня Предела",description:"Последние реликвии первого акта."}
] as const;
export function gearReadiness(save:GameSave,party:HeroId[],nodeIndex:number){
 const missingWeapons=party.filter(id=>{const gearId=save.gear[id].weapon;return !gearId||!save.inventory.includes(gearId)||GEAR.find(g=>g.id===gearId)?.slot!=="weapon";});
 const missingAccessories=party.filter(id=>{const gearId=save.gear[id].offhand;return !gearId||!save.inventory.includes(gearId)||GEAR.find(g=>g.id===gearId)?.slot!=="offhand";});
 const requiredStars=nodeIndex>=14?3:nodeIndex>=11?2:1;
 const underUpgraded=party.filter(id=>{const w=save.gear[id].weapon,g=save.gear[id].offhand;return nodeIndex>=11&&((w?save.gearStars[w]??1:0)<requiredStars||(g?save.gearStars[g]??1:0)<requiredStars);});
 return {missingWeapons,missingAccessories,underUpgraded,requiredStars,ready:(nodeIndex<5||missingWeapons.length===0)&&(nodeIndex<8||missingAccessories.length===0)&&(nodeIndex<11||underUpgraded.length===0)};
}
export function workshopForNode(nodeId:string){return WORKSHOPS.find(w=>w.nodeId===nodeId);}
export function blueprintsAtWorkshop(nodeId:string,save:GameSave){return GEAR.filter(g=>g.workshopNode===nodeId&&!save.blueprints.includes(g.id));}
export function loadSave():GameSave{
 try{
  const raw=localStorage.getItem("esterion-save-v2")??localStorage.getItem("esterion-save-v1");if(!raw)return structuredClone(DEFAULT_SAVE);
  const old=JSON.parse(raw) as Partial<GameSave>;const save={...structuredClone(DEFAULT_SAVE),...old,version:3,cauldronLevel:Math.max(1,Math.min(3,Number(old.cauldronLevel)||1)),alchemyIngredients:{...DEFAULT_SAVE.alchemyIngredients,...old.alchemyIngredients},potionStock:{...DEFAULT_SAVE.potionStock,...old.potionStock,...(old.potionStock?{}:{healing:old.potions??2})},unlockedAlchemy:Array.isArray(old.unlockedAlchemy)?old.unlockedAlchemy:["healing-draught"],blueprints:[...new Set([...(old.blueprints??[]),...(old.version===1?["bronze-sword","oak-buckler"]:[])])],gearStars:{...DEFAULT_SAVE.gearStars,...old.gearStars},materials:{...DEFAULT_SAVE.materials,...old.materials},gear:{...DEFAULT_SAVE.gear,...old.gear},subclasses:{...DEFAULT_SAVE.subclasses,...old.subclasses},bestStars:{...DEFAULT_SAVE.bestStars,...old.bestStars}};
  save.forgeLevel=Math.max(1,Math.min(3,Number(old.forgeLevel)||1));save.cauldronLevel=Math.max(1,Math.min(3,Number(save.cauldronLevel)||1));save.potions=save.potionStock.healing;save.subclasses={...save.subclasses};for(const hero of Object.keys(SUBCLASSES) as HeroId[]){if(!SUBCLASSES[hero].some(item=>item.id===save.subclasses[hero]))save.subclasses[hero]=DEFAULT_SAVE.subclasses[hero];}save.inventory=Array.isArray(old.inventory)?old.inventory.filter(id=>GEAR.some(g=>g.id===id)):[];
  save.blueprints=save.blueprints.filter(id=>GEAR.some(g=>g.id===id));return save;
 }catch{return structuredClone(DEFAULT_SAVE);}
}
export function saveGame(save:GameSave){save.version=3;save.potions=save.potionStock.healing;localStorage.setItem("esterion-save-v2",JSON.stringify(save));}
export function rewardNode(save:GameSave,nodeId:string,stars:number){
 const node=NODES.find(n=>n.id===nodeId);if(!node)return;
 if(save.clearedNodes.includes(nodeId)){save.bestStars[nodeId]=Math.max(save.bestStars[nodeId]??0,stars);save.materials.ore+=Math.max(1,Math.ceil(node.index/2));save.materials.wood+=node.index%2===0?1:0;save.materials.herbs+=node.index%3===0?1:0;save.alchemyIngredients.vials+=1;save.alchemyIngredients.water+=1;save.alchemyIngredients.berries+=node.index>=3?1:0;save.alchemyIngredients.roots+=node.index>=5?1:0;return;}
 save.clearedNodes.push(nodeId);save.unlockedNode=Math.max(save.unlockedNode,node.index+1);save.bestStars[nodeId]=Math.max(save.bestStars[nodeId]??0,stars);
 save.coins+=node.index===1?18:node.index===2?26:20+node.index*8;
 save.materials.ore+=node.index===1?3:node.index===2?4:Math.max(6,2+node.index*2);
 save.materials.wood+=node.index===1?2:Math.max(1,Math.floor(node.index/2));save.materials.herbs+=node.index===2?3:Math.max(1,Math.floor(node.index/3));
 save.potionStock.healing+=1;save.potions=save.potionStock.healing;save.alchemyIngredients.vials+=2;save.alchemyIngredients.water+=2;save.alchemyIngredients.berries+=node.index>=3?2:1;save.alchemyIngredients.roots+=node.index>=4?2:1;if(node.index>=2&&!save.unlockedAlchemy.includes("rage-tonic"))save.unlockedAlchemy.push("rage-tonic");if(node.index>=3&&!save.unlockedAlchemy.includes("team-elixir"))save.unlockedAlchemy.push("team-elixir");
}
export function buyBlueprint(save:GameSave,blueprintId:string,workshopNodeId?:string){
 const item=GEAR.find(g=>g.id===blueprintId);if(!item)throw new Error("Чертёж не найден");
 if(save.blueprints.includes(blueprintId))throw new Error("Чертёж уже изучен");
 if(workshopNodeId&&item.workshopNode!==workshopNodeId)throw new Error("Этот чертёж продаётся в другой мастерской");
 if(save.coins<item.blueprintCost)throw new Error("Недостаточно монет для чертежа");
 save.coins-=item.blueprintCost;save.blueprints.push(blueprintId);
}
export function craft(save:GameSave,recipe:string){
 if(recipe==="healing-potion"||recipe==="healing-draught"){brewPotion(save,"healing-draught");return;}
 const item=GEAR.find(g=>g.id===recipe);if(!item)throw new Error("Неизвестный рецепт");
 if(!save.blueprints.includes(recipe))throw new Error("Сначала изучите чертёж в лавке мастера");
 if(save.inventory.includes(recipe))throw new Error("Предмет уже создан — его можно улучшить");
 if(save.materials.ore<item.ore||save.materials.wood<item.wood||save.materials.herbs<item.herbs)throw new Error("Недостаточно материалов");
 save.materials.ore-=item.ore;save.materials.wood-=item.wood;save.materials.herbs-=item.herbs;save.inventory.push(recipe);save.gearStars[recipe]=save.forgeLevel;
}

export type AlchemyRecipeId="healing-draught"|"rage-tonic"|"team-elixir";
export const ALCHEMY_RECIPES:{id:AlchemyRecipeId;name:string;description:string;unlockNode:number;ingredients:{vials:number;water:number;berries:number;roots:number};effect:string;kind:"healing"|"rage"|"team"}[]=[
 {id:"healing-draught",name:"Отвар живицы",description:"Восстанавливает 45 HP выбранной героине",unlockNode:1,ingredients:{vials:2,water:2,berries:2,roots:0},effect:"45 HP одной героине",kind:"healing"},
 {id:"rage-tonic",name:"Эфирный тоник",description:"Заполняет Перец ярости на 35 единиц",unlockNode:2,ingredients:{vials:2,water:2,berries:1,roots:1},effect:"+35 ярости",kind:"rage"},
 {id:"team-elixir",name:"Эликсир сплочения",description:"Восстанавливает 28 HP всему отряду",unlockNode:3,ingredients:{vials:3,water:2,berries:2,roots:2},effect:"28 HP всему отряду",kind:"team"}
];
export function brewPotion(save:GameSave,recipeId:string){
 const recipe=ALCHEMY_RECIPES.find(r=>r.id===recipeId);if(!recipe)throw new Error("Рецепт алхимии не найден");
 if(!save.unlockedAlchemy.includes(recipeId))throw new Error("Рецепт ещё не открыт");
 const bag=save.alchemyIngredients;
 for(const key of Object.keys(recipe.ingredients) as (keyof typeof bag)[])if(bag[key]<recipe.ingredients[key])throw new Error("Недостаточно алхимических ингредиентов");
 for(const key of Object.keys(recipe.ingredients) as (keyof typeof bag)[])bag[key]-=recipe.ingredients[key];
 save.potionStock[recipe.kind]+=save.cauldronLevel;save.potions=save.potionStock.healing;
 return save.cauldronLevel;
}
export function upgradeCauldron(save:GameSave){
 if(save.cauldronLevel>=3)throw new Error("Котёл уже улучшен до максимума");
 const next=save.cauldronLevel+1,cost={vials:next*3,water:next*3,berries:next*2,roots:next*2};
 const bag=save.alchemyIngredients;
 for(const key of Object.keys(cost) as (keyof typeof cost)[])if(bag[key]<cost[key])throw new Error("Недостаточно ингредиентов для улучшения котла");
 for(const key of Object.keys(cost) as (keyof typeof cost)[])bag[key]-=cost[key];
 save.cauldronLevel=next;
}

export function upgradeForge(save:GameSave){
 if(save.forgeLevel>=3)throw new Error("Наковальня уже улучшена до максимума");
 const next=save.forgeLevel+1,ore=next*12,wood=next*8,coins=next*15;
 if(save.materials.ore<ore||save.materials.wood<wood||save.coins<coins)throw new Error("Недостаточно ресурсов для улучшения наковальни");
 save.materials.ore-=ore;save.materials.wood-=wood;save.coins-=coins;save.forgeLevel=next;
}
export function upgradeGear(save:GameSave,gearId:string){
 const item=GEAR.find(g=>g.id===gearId);if(!item||!save.inventory.includes(gearId))throw new Error("Сначала создайте предмет");
 const stars=save.gearStars[gearId]??1;if(stars>=3)throw new Error("Достигнут максимальный уровень улучшения");
 const multiplier=stars;const ore=item.ore*multiplier,wood=item.wood*multiplier,herbs=item.herbs*multiplier;
 if(save.materials.ore<ore||save.materials.wood<wood||save.materials.herbs<herbs)throw new Error("Недостаточно материалов для улучшения");
 save.materials.ore-=ore;save.materials.wood-=wood;save.materials.herbs-=herbs;save.gearStars[gearId]=stars+1;
}
export function equip(save:GameSave,hero:HeroId,gearId:string){
 const item=GEAR.find(g=>g.id===gearId);if(!item||!save.inventory.includes(gearId))throw new Error("Предмет недоступен");
 if(item.slot==="weapon"&&item.heroineId!==hero)throw new Error("Это оружие предназначено для другой героини");
 save.gear[hero][item.slot]=gearId;
}
