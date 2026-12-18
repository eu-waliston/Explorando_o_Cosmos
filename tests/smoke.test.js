const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../js/modules/astronomy-data.js'), 'utf8');
const context = { window: { Cosmos: { GALAXIES: {}, SYSTEMS: {}, BODIES: {} } } };
vm.runInNewContext(source, context);
const { GALAXIES, SYSTEMS, BODIES } = context.window.Cosmos;
test('todos os sistemas referenciados por galáxias existem', () => {
  for (const galaxy of Object.values(GALAXIES)) for (const id of galaxy.systems) assert.ok(SYSTEMS[id], id);
});
test('todos os corpos referenciados por sistemas existem', () => {
  for (const system of Object.values(SYSTEMS)) for (const id of system.bodies) assert.ok(BODIES[id], id);
});
test('todos os sistemas possuem estrela e galáxia válidas', () => {
  for (const system of Object.values(SYSTEMS)) {
    assert.ok(BODIES[system.starId], system.starId);
    assert.ok(GALAXIES[system.galaxyId], system.galaxyId);
  }
});
test('luas têm nome e parâmetros orbitais válidos', () => {
  for (const body of Object.values(BODIES)) for (const moon of body.moons || []) {
    assert.ok(moon.name);
    assert.ok(moon.radius > 0);
    assert.ok(moon.distance > 0);
  }
});
test('conteúdo expandido inclui galáxias satélites e objetos profundos', () => {
  assert.ok(GALAXIES['large-magellanic-cloud']);
  assert.ok(GALAXIES['small-magellanic-cloud']);
  assert.equal(BODIES['sagittarius-a-star'].type, 'Buraco Negro Supermassivo');
  assert.ok(SYSTEMS.trappist);
});
