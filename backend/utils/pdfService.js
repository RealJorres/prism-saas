const puppeteer = require("puppeteer-core");

const launchOptions = {};
if (process.env.PUPPETEER_EXECUTABLE_PATH) {
  launchOptions.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
} else {
  // If running locally and puppeteer isn't installed with chromium, this may fail.
  // For production, use a Docker image with Chrome or set the path.
}

exports.htmlToPdfBuffer = async (html) => {
  const browser = await puppeteer.launch(launchOptions);
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "networkidle0" });
  const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
  await browser.close();
  return pdfBuffer;
};
