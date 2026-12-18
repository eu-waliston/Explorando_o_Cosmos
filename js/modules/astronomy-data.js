(function (global) {
  'use strict';
  const app = global.Cosmos;
  if (!app) return;
  const { GALAXIES, SYSTEMS, BODIES } = app;
  const addGalaxy = (id, data) => { if (!GALAXIES[id]) GALAXIES[id] = { id, ...data }; };
  addGalaxy('large-magellanic-cloud', {
    name:'Grande Nuvem de Magalhães', type:'Galáxia Anã Irregular', color:0xffc58f,
    position:[-420, -170, 360], scale:.32,
    stats:{'Distância da Terra':'~163.000 anos-luz','Tipo':'Anã irregular','Diâmetro':'~32.000 anos-luz'},
    sources:[{label:'NASA Science — Large Magellanic Cloud',url:'https://science.nasa.gov/universe/galaxies/large-magellanic-cloud/'}],
    dataQuality:{status:'reference',note:'Distância e dimensões aproximadas; valores arredondados para visualização didática.'},
    description:'Galáxia satélite da Via Láctea, rica em regiões de formação estelar. Abriga a Nebulosa da Tarântula.',
    facts:['É visível a olho nu no hemisfério sul.','A Nebulosa da Tarântula é uma das regiões de formação estelar mais ativas do Grupo Local.'],
    systems:[]
  });
  addGalaxy('small-magellanic-cloud', {
    name:'Pequena Nuvem de Magalhães', type:'Galáxia Anã Irregular', color:0x9fc9ff,
    position:[-510, -220, 430], scale:.2,
    stats:{'Distância da Terra':'~206.000 anos-luz','Tipo':'Anã irregular','Diâmetro':'~18.000 anos-luz'},
    sources:[{label:'NASA Science — Small Magellanic Cloud',url:'https://science.nasa.gov/missions/hubble/hubble-captures-a-glittering-neighbor/'}],
    dataQuality:{status:'reference',note:'Distância e dimensões aproximadas; valores arredondados para visualização didática.'},
    description:'Galáxia anã irregular próxima da Via Láctea, com população estelar e gás em interação gravitacional com sua companheira maior.',
    facts:['É observável a olho nu em céus escuros do hemisfério sul.','A interação com a Grande Nuvem de Magalhães influencia sua estrutura.'], systems:[]
  });
  const satellites = [
    ['sagittarius-dwarf','Anã de Sagitário',0xb99bdb,[-260,90,240],'~70.000 anos-luz'],
    ['draco-dwarf','Anã de Draco',0x9fa8da,[340,180,-220],'~260.000 anos-luz'],
    ['ursa-minor-dwarf','Anã da Ursa Menor',0x8bc6c8,[390,-130,-310],'~200.000 anos-luz'],
    ['canis-major-dwarf','Candidata de Cão Maior',0xd6a57c,[-180,-90,180],'~25.000 anos-luz']
  ];
  satellites.forEach(([id,name,color,position,distance])=>addGalaxy(id,{
    name,type:id==='canis-major-dwarf'?'Candidata — natureza debatida':'Galáxia Anã Esferoidal',color,position,scale:.12,
    stats:{'Distância aproximada da Terra':distance,'Grupo':'Grupo Local'},
    description:id==='canis-major-dwarf'?'A estrutura de Cão Maior foi proposta como uma galáxia anã próxima, mas sua natureza como galáxia independente é debatida. O catálogo a mantém identificada como candidata, não como satélite confirmado.':name+' é uma galáxia anã associada à vizinhança gravitacional da Via Láctea. Distâncias e classificações são apresentadas de forma didática.',
    facts:id==='canis-major-dwarf'?['A interpretação como galáxia anã é controversa; parte da estrutura pode estar associada ao disco deformado da Via Láctea.']:['Galáxias anãs ajudam a estudar a formação e evolução de estruturas maiores.'],
    dataQuality:{status:id==='canis-major-dwarf'?'debated':'approximate',note:id==='canis-major-dwarf'?'Identificação controversa na literatura; não tratar como satélite confirmado.':'Distância aproximada, apresentada como referência didática.'},systems:[]
  }));
  addGalaxy('ngc-185',{name:'NGC 185',type:'Galáxia Anã Esferoidal',color:0xd3b3a0,position:[-1040,170,-740],scale:.13,
    stats:{'Distância da Terra':'~2 milhões de anos-luz','Galáxia hospedeira':'Andrômeda'},
    sources:[{label:'NASA Hubble — Caldwell 18 / NGC 185',url:'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-18/'}],
    dataQuality:{status:'reference',note:'Distância arredondada conforme a ficha do catálogo Caldwell da NASA.'},
    description:'Galáxia anã satélite de Andrômeda, com população estelar antiga e atividade residual de formação estelar.',
    facts:['Também é catalogada como Caldwell 18.'],systems:[]});
  addGalaxy('ngc-147',{name:'NGC 147',type:'Galáxia Anã Esferoidal',color:0xb6a6d8,position:[-1080,220,-790],scale:.11,
    stats:{'Distância da Terra':'~2,5 milhões de anos-luz','Galáxia hospedeira':'Andrômeda'},
    sources:[{label:'NASA Hubble — Caldwell 17 / NGC 147',url:'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-caldwell-catalog/caldwell-17/'}],
    dataQuality:{status:'reference',note:'Distância aproximada conforme a ficha do catálogo Caldwell da NASA.'},
    description:'Galáxia anã esferoidal do Grupo Local, companheira gravitacional de Andrômeda.',
    facts:['Sua população estelar é dominada por estrelas antigas.'],systems:[]});
  const body=(id,data)=>{if(!BODIES[id])BODIES[id]={id,...data};};
  body('sirius',{name:'Sirius A',type:'Estrela — Sequência Principal (A1V)',radius:2.8,distance:0,period:0,tilt:0,color:0xc9ddff,texture:'sun',emissive:0xb9d5ff,
    stats:{'Distância da Terra':'8,6 anos-luz','Tipo espectral':'A1V','Magnitude aparente':'−1,46'},
    description:'Sirius é a estrela mais brilhante do céu noturno terrestre. É um sistema binário; Sirius A orbita com a anã branca Sirius B.',
    facts:['Sirius B é uma anã branca.','O sistema está a cerca de 8,6 anos-luz.'],sources:[{label:'NASA',url:'https://science.nasa.gov/universe/stars/'}]});
  body('sirius-b',{name:'Sirius B',type:'Estrela — Anã Branca',radius:.8,distance:5,period:.22,tilt:0,color:0xd9e9ff,texture:'ice',
    stats:{'Tipo':'Anã branca','Distância do sistema':'Órbita Sirius A'},
    description:'Companheira compacta de Sirius A, uma anã branca extremamente densa.',facts:['Foi uma das primeiras anãs brancas identificadas.']});
  body('trappist-star',{name:'TRAPPIST-1',type:'Estrela — Anã ultrafria',radius:1.35,distance:0,period:0,tilt:0,color:0xff765b,texture:'sun',emissive:0xff4d35,
    stats:{'Distância da Terra':'~40 anos-luz','Tipo':'Anã ultrafria','Planetas conhecidos':'7'},
    description:'Anã ultrafria que hospeda um sistema compacto com sete planetas de tamanho terrestre conhecidos.',
    facts:['Vários planetas orbitam muito perto da estrela.','O sistema é um alvo importante para estudos atmosféricos.'],
    sources:[{label:'NASA Exoplanet Archive — TRAPPIST-1',url:'https://exoplanetarchive.ipac.caltech.edu/overview/TRAPPIST-1'}],
    dataQuality:{status:'confirmed',note:'Sistema com sete planetas confirmados; dados de parâmetros podem variar conforme a solução publicada.'}});
  const trappistPlanets=['b','c','d','e','f','g','h'];
  trappistPlanets.forEach((suffix,i)=>body('trappist-'+suffix,{name:'TRAPPIST-1 '+suffix.toUpperCase(),type:'Exoplaneta Rochoso',radius:.65+(i%3)*.12,distance:4+i*2,period:.8+i*.12,tilt:0,physical:{radiusEarth:[1.12,1.10,.79,.92,1.05,1.13,.76][i],orbitalPeriodDays:[1.5108,2.4218,4.0492,6.1010,9.2075,12.3524,18.7729][i]},dataQuality:{status:'confirmed',note:'Parâmetros físicos publicados no NASA Exoplanet Archive; tamanho e órbita 3D da cena são representações visuais, não escala real.'},color:[0x9a8f83,0xb59c83,0x8ca5b8,0x5d8ca8,0x9b8b78,0x7b9fba,0xaaa6a0][i],texture:i%2?'ice':'rocky',
    stats:{'Sistema':'TRAPPIST-1','Raio físico':([1.12,1.10,.79,.92,1.05,1.13,.76][i]+' raios terrestres'),'Período orbital':([1.5108,2.4218,4.0492,6.1010,9.2075,12.3524,18.7729][i]+' dias')},
    sources:[{label:'NASA Exoplanet Archive — TRAPPIST-1',url:'https://exoplanetarchive.ipac.caltech.edu/overview/TRAPPIST-1'}],
    description:'Exoplaneta do sistema TRAPPIST-1. Propriedades atmosféricas e condições superficiais ainda são objeto de investigação.',
    facts:['A existência de água líquida depende de condições atmosféricas e climáticas ainda estudadas.']}));
  body('sagittarius-a-star',{name:'Sagitário A*',type:'Buraco Negro Supermassivo',radius:3.4,distance:0,period:0,tilt:0,color:0x4c3b69,texture:'gas',emissive:0x8a5cff,
    stats:{'Massa':'~4 milhões de massas solares','Localização':'Centro da Via Láctea','Distância do Sol':'~26.000 anos-luz'},
    description:'Fonte compacta de rádio no centro da Via Láctea, associada a um buraco negro supermassivo. A esfera visual é uma representação artística, não uma imagem em escala.',
    facts:['A colaboração Event Horizon Telescope publicou a imagem da região ao redor do objeto em 2022.'],
    sources:[{label:'NASA Science — centro da Via Láctea',url:'https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-is-the-center-of-our-galaxy-like/'},{label:'Event Horizon Telescope',url:'https://eventhorizontelescope.org/'}],
    dataQuality:{status:'reference',note:'Massa aproximada de quatro milhões de massas solares, conforme material da NASA.'}});
  body('orion-nebula',{name:'Nebulosa de Órion (M42)',type:'Nebulosa de emissão e região de formação estelar',radius:3.1,distance:0,period:0,tilt:0,color:0xc28dff,texture:'gas',
    stats:{'Distância da Terra':'~1.344 anos-luz','Constelação':'Órion'},
    description:'Região de formação estelar próxima, onde nuvens de gás e poeira dão origem a novas estrelas.',
    facts:['Pode ser observada a olho nu sob céus escuros.','Abriga o Aglomerado do Trapézio.'],
    sources:[{label:'NASA',url:'https://science.nasa.gov/mission/hubble/'}]});
  body('crab-nebula',{name:'Nebulosa do Caranguejo (M1)',type:'Remanescente de supernova',radius:2.5,distance:0,period:0,tilt:0,color:0xff987b,texture:'gas',
    stats:{'Distância da Terra':'~6.500 anos-luz','Constelação':'Touro'},
    description:'Remanescente de uma explosão de supernova observada por astrônomos no ano de 1054.',
    facts:['No centro existe um pulsar que emite radiação regularmente.'],
    sources:[{label:'NASA Chandra',url:'https://chandra.harvard.edu/'}]});
  SYSTEMS.sirius={id:'sirius',galaxyId:'milky-way',name:'Sistema Sirius',starId:'sirius',description:'Sistema estelar binário próximo, com Sirius A e Sirius B.',bodies:['sirius','sirius-b']};
  SYSTEMS.trappist={id:'trappist',galaxyId:'milky-way',name:'Sistema TRAPPIST-1',starId:'trappist-star',description:'Sistema compacto com sete exoplanetas conhecidos.',bodies:['trappist-star',...trappistPlanets.map(x=>'trappist-'+x)]};
  SYSTEMS['deep-space']={id:'deep-space',kind:'collection',galaxyId:'milky-way',name:'Catálogo do espaço profundo',starId:'sagittarius-a-star',primaryBodyId:'sagittarius-a-star',description:'Coleção temática de objetos observacionais; não representa um sistema gravitacional. Inclui um buraco negro supermassivo e nebulosas.',bodies:['sagittarius-a-star','orion-nebula','crab-nebula']};
  GALAXIES['milky-way'].systems.push('sirius','trappist','deep-space');
  const sourceMap = {"mercurio":"https://science.nasa.gov/mercury/","venus":"https://science.nasa.gov/venus/","terra":"https://science.nasa.gov/earth/","marte":"https://science.nasa.gov/mars/","jupiter":"https://science.nasa.gov/jupiter/","saturno":"https://science.nasa.gov/saturn/","urano":"https://science.nasa.gov/uranus/","netuno":"https://science.nasa.gov/neptune/","sol":"https://science.nasa.gov/sun/","proxima":"https://exoplanets.nasa.gov/","proxima-b":"https://science.nasa.gov/exoplanets/","proxima-c":"https://science.nasa.gov/exoplanets/"};
  Object.entries(sourceMap).forEach(([id,url]) => {
    if (BODIES[id] && !BODIES[id].sources) BODIES[id].sources=[{label:'NASA Science',url}];
  });
  GALAXIES['milky-way'].sources=[{label:'NASA Science — centro da Via Láctea',url:'https://science.nasa.gov/mission/webb/science-overview/science-explainers/what-is-the-center-of-our-galaxy-like/'}];
  GALAXIES.andromeda.sources=[{label:'NASA Hubble — Messier 31',url:'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-31/'}];
  GALAXIES.triangulum.sources=[{label:'NASA Hubble — Messier 33',url:'https://science.nasa.gov/mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-33/'}];
  GALAXIES.triangulum.stats=GALAXIES.triangulum.stats||{};
  GALAXIES.triangulum.stats['Diâmetro']='~50.000 anos-luz';
  BODIES.sirius.sources=[{label:'SIMBAD — Sirius',url:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=Sirius'}];
  BODIES['sirius-b'].sources=[{label:'SIMBAD — Sirius B',url:'https://simbad.cds.unistra.fr/simbad/sim-id?Ident=Sirius%20B'}];
  Object.values(GALAXIES).forEach(galaxy => {
    if (!galaxy.dataQuality) galaxy.dataQuality={status:'approximate',note:'Posição e tamanho visual são parâmetros de composição da cena, não coordenadas nem escala astronômica.'};
  });
  Object.values(BODIES).forEach(body => {
    if (!body.dataQuality) body.dataQuality={status:'rounded',note:'Valores arredondados para fins didáticos. Consulte as fontes científicas indicadas para parâmetros de pesquisa.'};
  });
  global.Cosmos.MOONS = Object.values(BODIES).flatMap(parent=>(parent.moons||[]).map(m=>({...m,id:m.id||parent.id+':'+m.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-'),parentBodyId:parent.id})));
  global.Cosmos.DATA_SOURCES = {
    'solar-system':'https://science.nasa.gov/solar-system/',
    'exoplanets':'https://science.nasa.gov/exoplanets/',
    'galaxies':'https://science.nasa.gov/universe/galaxies/',
    'black-holes':'https://science.nasa.gov/universe/black-holes/'
  };
})(window);
