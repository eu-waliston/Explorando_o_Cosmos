const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

test('scripts do motor e dos módulos são carregados na ordem de dependência', () => {
  const expected = [
    'js/script.js',
    'js/modules/astronomy-data.js',
    'js/modules/camera-manager.js',
    'js/modules/resource-manager.js',
    'js/modules/education.js',
    'js/modules/accessibility.js',
    'js/modules/app-enhancements.js',
    'js/modules/learning-progress.js',
    'js/modules/immersive.js',
    'js/modules/science-integrations.js',
    'js/modules/performance.js'
  ];
  let previous = -1;
  for (const script of expected) {
    const index = html.indexOf('src="' + script + '"');
    assert.ok(index > previous, script + ' deve ser carregado na ordem esperada');
    assert.ok(fs.existsSync(path.join(root, script)), script + ' deve existir');
    previous = index;
  }
});

test('Three.js WebXR helper é carregado antes do motor', () => {
  assert.ok(html.indexOf('webxr/VRButton.js') < html.indexOf('src="js/script.js"'));
});

test('renderização usa setAnimationLoop para compatibilidade com WebXR', () => {
  const source = fs.readFileSync(path.join(root, 'js/script.js'), 'utf8');
  assert.match(source, /renderer\.setAnimationLoop\(\(\) => this\._loop\(\)\)/);
  assert.doesNotMatch(source, /requestAnimationFrame\(\(\) => this\._loop\(\)\)/);
});

test('descarte de recursos respeita páginas preservadas no back-forward cache', () => {
  const source = fs.readFileSync(path.join(root, 'js/modules/resource-manager.js'), 'utf8');
  assert.match(source, /if\(!event\.persisted\)app\.resourceManager\.dispose\(\)/);
});

test('integrações científicas usam endpoints públicos e não embutem chaves', () => {
  const source = fs.readFileSync(path.join(root, 'js/modules/science-integrations.js'), 'utf8');
  assert.match(source, /exoplanetarchive\.ipac\.caltech\.edu/);
  assert.match(source, /images-api\.nasa\.gov/);
  assert.doesNotMatch(source, /api_key\s*[:=]\s*['"][^'"]+['"]/i);
});

test('progresso do estudante usa armazenamento local sem coletar identidade', () => {
  const source = fs.readFileSync(path.join(root, 'js/modules/learning-progress.js'), 'utf8');
  assert.match(source, /localStorage/);
  assert.doesNotMatch(source, /email|password|cpf|token/i);
});
