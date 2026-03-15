import puppeteer from 'puppeteer';
const browser = await puppeteer.launch({headless:true, args:['--no-sandbox']});
const page = await browser.newPage();
await page.setViewport({width:1440, height:900});
await page.goto('http://localhost:3000', {waitUntil:'networkidle2', timeout:30000});
await new Promise(r => setTimeout(r, 1500));
const el = await page.$('[id="testimonios"]');
if (el) {
  await el.screenshot({path:'temporary screenshots/screenshot-54-reviews-section.png'});
  console.log('done');
} else {
  console.log('element not found');
}
await browser.close();
