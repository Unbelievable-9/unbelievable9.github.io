import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
const count = (readFileSync('dist/rss.xml','utf8').match(/<item>/g) || []).length
assert.ok(count >= 14)
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:4321/'
const browser = await chromium.launch({channel:'chrome'})
try {
  for(const width of [1440,390,320]){
    const page = await browser.newPage({viewport:{width,height:900}})
    await page.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort())
    page.setDefaultTimeout(3000)
    async function visit(href){
      const response=await page.goto(href)
      assert.equal(response.status(),200,href)
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,href)
    }
    await page.goto(base+'unbelievable9.github.io/2016/08/13/Swift-S1C1/index.html')
    await page.waitForSelector('article')
    await page.click('.toc summary')
    await page.locator('.toc a').first().click()
    assert.ok(new URL(page.url()).hash)
    await visit(base+'2016/08/15/Swift-S1C2/')
    await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copied=text}})})
    await page.locator('.copy').first().click()
    await page.waitForSelector('button:text("已复制")')
    assert.equal(await page.evaluate(()=>window.copied),await page.locator('pre').first().textContent())
    await visit(base)
    if(process.env.SCREENSHOTS) await page.screenshot({path:process.env.SCREENSHOTS+'/'+width+'.png',fullPage:true})
    await page.locator('summary').first().click()
    await page.click('header button')
    await page.click('nav a')
    await page.waitForSelector('html.light')
    const links=await page.locator('.row').evaluateAll(rows=>rows.map(r=>r.href))
    assert.equal(new Set(links).size,count)
    await page.fill('input','swift')
    assert.ok(await page.locator('.row:visible').count()>=9)
    await visit(base+'about/')
    for(const href of links){
      await visit(href)
      assert.ok(await page.locator('.related a').count())
      assert.ok((await page.locator('article').innerText()).length>0,href)
      if(href.includes('Hackintosh'))assert.ok(await page.getByText('查看原图').count())
    }
    await page.close()
    console.log(width,'passed')
  }
} finally {await browser.close()}
