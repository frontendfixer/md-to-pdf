const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const puppeteer = require('puppeteer');

const MD_DIR = path.resolve(__dirname, 'md');
const PDF_DIR = path.resolve(__dirname, 'pdf');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function cleanPdfDirectory() {
  const files = fs.readdirSync(PDF_DIR);
  for (const file of files) {
    if (file.endsWith('.pdf')) {
      fs.unlinkSync(path.join(PDF_DIR, file));
    }
  }
}

async function convertAll() {
  ensureDir(MD_DIR);
  ensureDir(PDF_DIR);

  cleanPdfDirectory();

  const mdFiles = fs
    .readdirSync(MD_DIR)
    .filter((file) => file.endsWith('.md'));

  if (mdFiles.length === 0) {
    console.log('No markdown files found.');
    return;
  }

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  for (const file of mdFiles) {
    const mdPath = path.join(MD_DIR, file);
    const pdfPath = path.join(
      PDF_DIR,
      file.replace(/\.md$/, '.pdf')
    );

    const markdown = fs.readFileSync(mdPath, 'utf-8');
    const html = marked(markdown);

    const document = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body {
              font-family: Arial, Helvetica, sans-serif;
              padding: 48px;
              line-height: 1.6;
            }
            h1, h2, h3 {
              page-break-after: avoid;
            }
            pre {
              background: #f4f4f4;
              padding: 12px;
              overflow-x: auto;
            }
            code {
              font-family: Menlo, Monaco, monospace;
            }
            table {
              border-collapse: collapse;
              width: 100%;
            }
            th, td {
              border: 1px solid #ccc;
              padding: 8px;
              text-align: left;
            }
          </style>
        </head>
        <body>
          ${html}
        </body>
      </html>
    `;

    await page.setContent(document, { waitUntil: 'networkidle0' });
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
    });

    console.log(`Created: ${path.basename(pdfPath)}`);
  }

  await browser.close();
}

convertAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
