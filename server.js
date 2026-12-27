import express from 'express';
import puppeteer from 'puppeteer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3456;

let browser = null;

// 初始化 Puppeteer
async function initBrowser() {
  if (!browser) {
    browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  }
  return browser;
}

// 静态文件服务
app.use(express.static(__dirname));

// 渲染 Mermaid 图表为 SVG
app.post('/api/render/svg', express.json(), async (req, res) => {
  try {
    const { code, theme = 'default' } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Missing code' });
    }

    const page = await (await initBrowser()).newPage();
    
    // 设置页面内容
    await page.setContent(`
      <!DOCTYPE html>
      <html>
      <head>
        <script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
        <style>
          body { margin: 0; padding: 20px; background: white; }
          .mermaid { display: flex; justify-content: center; }
        </style>
      </head>
      <body>
        <div class="mermaid">${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        <script>
          mermaid.initialize({ 
            startOnLoad: true, 
            theme: '${theme}',
            securityLevel: 'loose'
          });
        </script>
      </body>
      </html>
    `);

    // 等待 Mermaid 渲染完成
    await page.waitForSelector('.mermaid svg', { timeout: 5000 });
    
    // 获取 SVG
    const svg = await page.evaluate(() => {
      const svgEl = document.querySelector('.mermaid svg');
      return svgEl ? svgEl.outerHTML : null;
    });

    await page.close();

    if (!svg) {
      return res.status(500).json({ error: 'Render failed' });
    }

    res.setHeader('Content-Type', 'image/svg+xml');
    res.send(svg);
  } catch (error) {
    console.error('SVG render error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 渲染 Mermaid 图表为 PDF
app.post('/api/render/pdf', express.json(), async (req, res) => {
  try {
    const { code, theme = 'default' } = req.body;
    
    if (!code) {
      return res.status(400).json({ error: 'Missing code' });
    }

    const page = await (await initBrowser()).newPage();
    
    // 设置页面内容
    await page.setContent(`
      <!DOCTYPE html>
      <html>
      <head>
        <script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script>
        <style>
          body { margin: 0; padding: 40px; background: white; }
          .mermaid { display: flex; justify-content: center; }
        </style>
      </head>
      <body>
        <div class="mermaid">${code.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
        <script>
          mermaid.initialize({ 
            startOnLoad: true, 
            theme: '${theme}',
            securityLevel: 'loose'
          });
        </script>
      </body>
      </html>
    `);

    // 等待 Mermaid 渲染完成
    await page.waitForSelector('.mermaid svg', { timeout: 5000 });
    
    // 获取 SVG 尺寸
    const dimensions = await page.evaluate(() => {
      const svgEl = document.querySelector('.mermaid svg');
      if (!svgEl) return null;
      const rect = svgEl.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    });

    if (!dimensions) {
      await page.close();
      return res.status(500).json({ error: 'Render failed' });
    }

    // 生成 PDF
    const pdf = await page.pdf({
      width: dimensions.width + 80,
      height: dimensions.height + 80,
      printBackground: true,
      margin: { top: 40, right: 40, bottom: 40, left: 40 }
    });

    await page.close();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="mermaid-diagram.pdf"');
    res.send(pdf);
  } catch (error) {
    console.error('PDF render error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Mermaid Editor server running at http://localhost:${PORT}`);
  console.log('API endpoints:');
  console.log('  POST /api/render/svg - Render to SVG');
  console.log('  POST /api/render/pdf - Render to PDF');
});

// 优雅关闭
process.on('SIGINT', async () => {
  if (browser) await browser.close();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  if (browser) await browser.close();
  process.exit(0);
});
