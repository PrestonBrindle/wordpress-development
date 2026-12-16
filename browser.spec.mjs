import {test,expect} from '@playwright/test';
const url=process.env.DEMO_URL||'http://127.0.0.1:8000/';
test('live preview and escaped block markup',async ({page})=>{
 await page.goto(url);
 await page.getByLabel('Review title').fill('<script>demo</script>');
 await page.getByLabel('Summary').fill('A & B');
 await page.getByLabel('Rating',{exact:true}).selectOption('5');
 await expect(page.locator('#p-title')).toHaveText('<script>demo</script>');
 await expect(page.locator('#output')).toHaveValue(/&lt;script&gt;demo&lt;\/script&gt;/);
 await expect(page.locator('#output')).toHaveValue(/A &amp; B/);
 await expect(page.locator('#p-rating')).toHaveText('Rating: 5 / 5');
});
test('mobile viewport has no document overflow or page errors',async ({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.setViewportSize({width:320,height:800});await page.goto(url);await expect(page.locator('h1')).toBeVisible();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);expect(errors).toEqual([]);
});
