import {test,expect} from "@playwright/test";

test.beforeEach(async({page})=>{
 await page.goto("/");
 await page.evaluate(()=>localStorage.clear());
 await page.reload();
});

test("campaign map renders and navigation opens roster and workshop",async({page})=>{
 await expect(page.getByRole("heading",{name:"Путь через Эстерион"})).toBeVisible();
 await expect(page.locator("[data-node='forest-path']")).toBeEnabled();
 await expect(page.locator("[data-node='mossy-bridge']")).toBeDisabled();
 await page.getByRole("button",{name:"Героини"}).click();
 await expect(page.getByRole("heading",{name:"Героини Эстериона"})).toBeVisible();
 await expect(page.locator(".hero-manage-card")).toHaveCount(5);
 await page.getByRole("button",{name:"Мастерская"}).click();
 await expect(page.getByRole("heading",{name:"Мастерская у тракта"})).toBeVisible();
});

test("player can craft, equip and keep an item after reload",async({page})=>{
 await page.getByRole("button",{name:"Мастерская"}).click();
 await page.locator("[data-craft='bronze-sword']").click();
 await expect(page.locator(".inventory-item").filter({hasText:"Бронзовый клинок"})).toBeVisible();
 await page.getByRole("button",{name:"Героини"}).click();
 const weapon=page.locator("[data-gear='warrior:weapon']");
 await weapon.selectOption("bronze-sword");
 await expect(weapon).toHaveValue("bronze-sword");
 await page.reload();
 await page.getByRole("button",{name:"Героини"}).click();
 await expect(page.locator("[data-gear='warrior:weapon']")).toHaveValue("bronze-sword");
});

test("battle accepts three manual actions and advances to the next round",async({page})=>{
 await page.locator("#prepare").click();
 await expect(page.locator(".section-title b")).toContainText("Выберите трёх героинь");
 await page.locator("#enter").click();
 await expect(page.locator(".battle-scene")).toBeVisible();
 await expect(page.locator(".heroine-unit")).toHaveCount(3);
 await expect(page.locator(".enemy-unit")).toHaveCount(2);
 for(let i=0;i<3;i++){
   await page.locator("#attack").click();
   const target=page.locator(".enemy-unit:not([disabled])").first();
   await target.click();
 }
 await expect(page.locator(".battle-header h1")).toContainText("Раунд 2");
 await expect(page.locator(".battle-journal")).toContainText("атак");
});

test("battle rejects an invalid ally target for a direct attack",async({page})=>{
 await page.locator("#prepare").click();
 await page.locator("#enter").click();
 await page.locator(".heroine-unit").nth(1).click();
 await page.locator("#skill").click();
 await page.locator(".enemy-unit").first().click();
 await expect(page.locator(".battle-journal")).toContainText("охвачен пламенем");
 await expect(page.locator(".battle-header h1")).toContainText("Раунд 1");
});

test("subclass selection persists between screens",async({page})=>{
 await page.getByRole("button",{name:"Героини"}).click();
 const selector=page.locator("[data-subclass='warrior']");
 await selector.selectOption("samurai");
 await expect(selector).toHaveValue("samurai");
 await page.reload();
 await page.getByRole("button",{name:"Героини"}).click();
 await expect(page.locator("[data-subclass='warrior']")).toHaveValue("samurai");
});

test("a selected target resolves the heroine action immediately",async({page})=>{
 await page.locator("#prepare").click();
 await page.locator("#enter").click();
 const wolf=page.locator(".enemy-unit").filter({hasText:"Порченый волк"});
 const before=await wolf.locator(".unit-health i").evaluate(el=>getComputedStyle(el).width);
 await page.locator("#attack").click();
 await wolf.click();
 await expect(page.locator(".battle-journal")).toContainText("наносит");
 await expect(wolf.locator(".unit-health i")).not.toHaveCSS("width",before);
 await expect(page.locator("#confirm")).toHaveCount(0);
});


test("heroine atlas shows six subclass portraits and equips the chosen portrait in battle",async({page})=>{
 await page.getByRole("button",{name:"Героини"}).click();
 const card=page.locator(".hero-manage-card").filter({hasText:"Аурелия"});
 await expect(card.locator(".subclass-portrait")).toHaveCount(6);
 await card.locator("[data-subclass-card='warrior:samurai']").click();
 await expect(card.locator("[data-subclass='warrior']")).toHaveValue("samurai");
 await expect(card.locator(".subclass-portrait.selected")).toContainText("Самурай");
 await page.locator("#prepare").count();
 await page.getByRole("button",{name:"Карта"}).click();
 await page.locator("#prepare").click();
 await page.locator("#enter").click();
 await expect(page.locator(".heroine-unit").first().locator("img")).toHaveAttribute("data-portrait-src",/aurelia-samurai.webp/);
});
