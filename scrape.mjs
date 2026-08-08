import puppeteer from 'puppeteer';

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  // Navigate to the page
  await page.goto('https://enterprise.accredian.com/', { waitUntil: 'networkidle0' });
  
  // Extract all text content
  const content = await page.evaluate(() => {
    return document.body.innerText;
  });
  
  console.log(content);
  
  await browser.close();
})();
