(function (global) {
  'use strict';
  const app = global.Cosmos;
  if (!app) return;
  const EXOPLANET_API = 'https://exoplanetarchive.ipac.caltech.edu/TAP/sync';
  const NASA_IMAGES_API = 'https://images-api.nasa.gov/search';

  function makePanel() {
    let panel = document.getElementById('science-panel');
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'science-panel';
      panel.className = 'education-panel science-panel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-modal', 'true');
      panel.setAttribute('aria-labelledby', 'science-title');
      document.getElementById('app').appendChild(panel);
    }
    panel.innerHTML = '<button type="button" class="panel-close" aria-label="Fechar">✕</button><h3 id="science-title">Conexões científicas</h3><p>Consulte catálogos públicos. Os resultados são carregados sob demanda e podem ficar indisponíveis temporariamente.</p><div class="science-actions"><button type="button" id="load-exoplanets">🪐 Consultar TRAPPIST-1</button><label for="nasa-query">Buscar imagens na NASA</label><div class="science-search"><input id="nasa-query" value="galaxies" maxlength="80" /><button type="button" id="search-nasa">Buscar</button></div></div><p id="science-status" role="status" aria-live="polite"></p><div id="science-results"></div><div class="science-sources"><a href="https://exoplanetarchive.ipac.caltech.edu/" target="_blank" rel="noopener noreferrer">NASA Exoplanet Archive</a><a href="https://images.nasa.gov/" target="_blank" rel="noopener noreferrer">NASA Image and Video Library</a></div>';
    panel.querySelector('.panel-close').onclick = () => panel.remove();
    panel.querySelector('.panel-close').focus();
    panel.querySelector('#load-exoplanets').onclick = loadExoplanets;
    panel.querySelector('#search-nasa').onclick = () => searchImages(panel.querySelector('#nasa-query').value);
    panel.querySelector('#nasa-query').addEventListener('keydown', event => {
      if (event.key === 'Enter') searchImages(event.currentTarget.value);
    });
    return panel;
  }

  function status(message) {
    const node = document.getElementById('science-status');
    if (node) node.textContent = message;
  }
  function clearResults() {
    const node = document.getElementById('science-results');
    if (node) node.replaceChildren();
    return node;
  }

  async function loadExoplanets() {
    const panel = makePanel();
    status('Consultando o NASA Exoplanet Archive…');
    const results = clearResults();
    const query = "select pl_name, pl_rade, pl_orbper, pl_orbsmax from pscomppars where hostname = 'TRAPPIST-1' order by pl_name";
    const url = EXOPLANET_API + '?query=' + encodeURIComponent(query) + '&format=json';
    try {
      const response = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const rows = await response.json();
      if (!Array.isArray(rows) || !rows.length) throw new Error('O catálogo não retornou planetas para esta consulta.');
      const table = document.createElement('table');
      table.className = 'science-table';
      const head = document.createElement('tr');
      ['Planeta', 'Raio (Terra)', 'Período (dias)', 'Semieixo (UA)'].forEach(label => {
        const th = document.createElement('th'); th.textContent = label; head.appendChild(th);
      });
      table.appendChild(head);
      rows.forEach(row => {
        const tr = document.createElement('tr');
        [row.pl_name, row.pl_rade, row.pl_orbper, row.pl_orbsmax].forEach(value => {
          const td = document.createElement('td');
          td.textContent = value === null || value === undefined ? '—' : String(value);
          tr.appendChild(td);
        });
        table.appendChild(tr);
      });
      results.appendChild(table);
      status(rows.length + ' registros recebidos diretamente do catálogo. Valores podem variar conforme a solução científica adotada.');
    } catch (error) {
      status('Não foi possível consultar o catálogo agora: ' + error.message);
    }
  }

  async function searchImages(term) {
    const panel = makePanel();
    const query = String(term || '').trim().slice(0, 80);
    if (!query) { status('Digite um termo para buscar imagens.'); return; }
    status('Buscando imagens na NASA…');
    const results = clearResults();
    try {
      const url = NASA_IMAGES_API + '?q=' + encodeURIComponent(query) + '&media_type=image&page_size=6';
      const response = await fetch(url, { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const payload = await response.json();
      const items = payload && payload.collection && Array.isArray(payload.collection.items) ? payload.collection.items : [];
      if (!items.length) { status('Nenhuma imagem encontrada para esta busca.'); return; }
      const grid = document.createElement('div');
      grid.className = 'science-image-grid';
      items.forEach(item => {
        const metadata = item.data && item.data[0] ? item.data[0] : {};
        const preview = item.links && item.links.find(link => link.rel === 'preview');
        if (!preview || !/^https:\/\//.test(preview.href)) return;
        try { const host = new URL(preview.href).hostname; if (host !== 'nasa.gov' && !host.endsWith('.nasa.gov')) return; } catch (_) { return; }
        const card = document.createElement('article');
        card.className = 'science-image-card';
        const image = document.createElement('img');
        image.src = preview.href;
        image.alt = metadata.title || 'Imagem do acervo NASA';
        image.loading = 'lazy';
        const title = document.createElement('p');
        title.textContent = metadata.title || 'Imagem sem título';
        const link = document.createElement('a');
        const nasaId = metadata.nasa_id;
        link.href = nasaId ? 'https://images.nasa.gov/details/' + encodeURIComponent(nasaId) : 'https://images.nasa.gov/';
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = 'Abrir registro NASA';
        card.append(image, title, link);
        grid.appendChild(card);
      });
      results.appendChild(grid);
      status('Resultados do acervo público NASA. Créditos e direitos de uso devem ser conferidos no registro original.');
    } catch (error) {
      status('Não foi possível buscar imagens agora: ' + error.message);
    }
  }

  const button = document.getElementById('sciencebtn');
  if (button) button.addEventListener('click', () => makePanel());
  app.science = { loadExoplanets, searchImages };
})(window);
