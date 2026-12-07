const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const config = JSON.parse(fs.readFileSync('./app.config.json', 'utf8'));

const buildDir = path.join(__dirname, 'build');
const assetsOutDir = path.join(buildDir, 'assets');
const srcAssetsDir = path.join(__dirname, 'assets');

if (!fs.existsSync(buildDir)) {
  fs.mkdirSync(buildDir, { recursive: true });
}

if (fs.existsSync(srcAssetsDir)) {
  if (!fs.existsSync(assetsOutDir)) {
    fs.mkdirSync(assetsOutDir, { recursive: true });
  }
  fs.cpSync(srcAssetsDir, assetsOutDir, { recursive: true, force: true });
}

const template = fs.readFileSync('./src/index.template.html', 'utf8');
const html = template
  .replace(/\{\{CDN_URL\}\}/g, config.cdnUrl)
  .replace(/\{\{CSS_URL\}\}/g, config.cssUrl)
  .replace(/\{\{appName\}\}/g, config.appName);

fs.writeFileSync(path.join(buildDir, 'index.html'), html, 'utf8');

if (fs.existsSync('./src/style.css')) {
  fs.copyFileSync('./src/style.css', path.join(buildDir, 'style.css'));
}

// copy nodes/
const srcNodesDir = path.join(__dirname, 'src', 'nodes');
const nodesOutDir = path.join(buildDir, 'nodes');
if (fs.existsSync(srcNodesDir)) {
  if (!fs.existsSync(nodesOutDir)) fs.mkdirSync(nodesOutDir, { recursive: true });
  fs.cpSync(srcNodesDir, nodesOutDir, { recursive: true, force: true });
}

// copy app.js
if (fs.existsSync('./src/app.js')) {
  fs.copyFileSync('./src/app.js', path.join(buildDir, 'app.js'));
}

console.log('Build output written to:', buildDir);

const packageJson = JSON.parse(fs.readFileSync('./package.json', 'utf8'));
packageJson.build.productName = config.appName;
packageJson.build.directories.output = config.outDir;

const iconPath = path.join(__dirname, config.icon);
if (fs.existsSync(iconPath)) {
  packageJson.build.win.icon = config.icon;
} else if (packageJson.build.win) {
  delete packageJson.build.win.icon;
}
fs.writeFileSync('./package.json', JSON.stringify(packageJson, null, 2) + '\n', 'utf8');

if (process.argv.includes('--dev')) {
  console.log('Dev build complete. Skipping electron-builder packaging.');
} else {
  console.log('Running electron-builder --win ...');
  execSync('npx electron-builder --win', { stdio: 'inherit' });
}
