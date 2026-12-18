const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('../js/modules/astronomy-data.js'), 'utf8');
const bodyIds = ['sol','mercurio','venus','terra','marte','jupiter','saturno','urano','netuno','proxima','proxima-b','proxima-c'];
const bodies = Object.fromEntries(bodyIds.map(id => [id, { id }]));
bodies.terra.moons = [{ name: 'Lua', radius: 0.3, distance: 2.4 }];
const context = { window: { Cosmos: {
  GALAXIES: {
    'milky-way': { id: 'milky-way', systems: ['solar', 'alpha-centauri'] },
    andromeda: { id: 'andromeda', systems: [] },
    triangulum: { id: 'triangulum', systems: [] }
  },
  SYSTEMS: {
    solar: { id: 'solar', galaxyId: 'milky-way', starId: 'sol', bodies: bodyIds.slice(0, 9) },
    'alpha-centauri': { id: 'alpha-centauri', galaxyId: 'milky-way', starId: 'proxima', bodies: bodyIds.slice(9) }
  },
  BODIES: bodies
} } };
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

test('entradas controversas são explicitamente identificadas', () => {
  assert.equal(GALAXIES['canis-major-dwarf'].dataQuality.status, 'debated');
  assert.match(GALAXIES['canis-major-dwarf'].type, /debatida/i);
});
test('galáxias adicionadas possuem fontes específicas ou ressalvas de precisão', () => {
  for (const id of ['large-magellanic-cloud','small-magellanic-cloud','ngc-185','ngc-147']) {
    assert.ok(GALAXIES[id].sources && GALAXIES[id].sources.length, id);
    assert.ok(GALAXIES[id].dataQuality, id);
  }
});
test('os sete planetas TRAPPIST-1 têm parâmetros físicos positivos e fonte', () => {
  for (const suffix of ['b','c','d','e','f','g','h']) {
    const planet = BODIES['trappist-'+suffix];
    assert.ok(planet.physical.radiusEarth > 0);
    assert.ok(planet.physical.orbitalPeriodDays > 0);
    assert.ok(planet.sources.some(source => source.url.includes('exoplanetarchive.ipac.caltech.edu')));
  }
});
test('fontes do catálogo usam HTTPS', () => {
  for (const object of [...Object.values(GALAXIES), ...Object.values(BODIES)]) {
    for (const source of object.sources || []) assert.equal(new URL(source.url).protocol, 'https:');
  }
});
