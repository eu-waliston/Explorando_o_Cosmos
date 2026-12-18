(function (global) {
  'use strict';
  const app = global.Cosmos;
  if (!app) return;

  const KEY = 'cosmos-explorer-progress-v1';
  const empty = () => ({ version: 1, quizzes: 0, bestScore: 0, bestTotal: 0, completedTours: 0, visitedObjects: [] });
  function read() {
    try {
      const value = JSON.parse(global.localStorage.getItem(KEY) || 'null');
      if (!value || value.version !== 1) return empty();
      return {
        ...empty(),
        ...value,
        visitedObjects: Array.isArray(value.visitedObjects) ? value.visitedObjects.filter(id => typeof id === 'string').slice(0, 500) : []
      };
    } catch (_) { return empty(); }
  }
  let state = read();
  function persist() {
    try { global.localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) { /* armazenamento indisponível ou bloqueado */ }
  }
  function recordVisit(id) {
    if (typeof id !== 'string' || !id) return;
    if (!state.visitedObjects.includes(id)) {
      state.visitedObjects.push(id);
      persist();
    }
  }
  function recordQuiz(result) {
    const score = Math.max(0, Number(result && result.score) || 0);
    const total = Math.max(0, Number(result && result.total) || 0);
    state.quizzes += 1;
    if (total && score / total >= (state.bestTotal ? state.bestScore / state.bestTotal : 0)) {
      state.bestScore = score;
      state.bestTotal = total;
    }
    persist();
  }
  function recordTour() {
    state.completedTours += 1;
    persist();
  }
  function summary() {
    return {
      quizzes: state.quizzes,
      bestScore: state.bestScore,
      bestTotal: state.bestTotal,
      completedTours: state.completedTours,
      visitedObjects: state.visitedObjects.length
    };
  }
  function openPanel() {
    let panel = document.getElementById('progress-panel');
    if (!panel) {
      panel = document.createElement('section');
      panel.id = 'progress-panel';
      panel.className = 'education-panel';
      panel.setAttribute('role', 'dialog');
      panel.setAttribute('aria-modal', 'true');
      panel.setAttribute('aria-labelledby', 'progress-title');
      document.getElementById('app').appendChild(panel);
    }
    const data = summary();
    panel.innerHTML = '<button type="button" class="panel-close" aria-label="Fechar">✕</button><h3 id="progress-title">Meu progresso</h3><p>Este progresso fica salvo somente neste navegador. Nenhuma conta ou dado pessoal é enviado.</p><div class="progress-grid"><div><strong id="progress-visits"></strong><span>objetos explorados</span></div><div><strong id="progress-quizzes"></strong><span>quizzes concluídos</span></div><div><strong id="progress-best"></strong><span>melhor resultado</span></div><div><strong id="progress-tours"></strong><span>tours concluídos</span></div></div><div id="progress-achievements" class="progress-achievements"></div><button type="button" id="progress-reset">Zerar progresso local</button>';
    panel.querySelector('.panel-close').onclick = () => panel.remove();
    panel.querySelector('#progress-visits').textContent = String(data.visitedObjects);
    panel.querySelector('#progress-quizzes').textContent = String(data.quizzes);
    panel.querySelector('#progress-best').textContent = data.bestTotal ? data.bestScore + '/' + data.bestTotal : '—';
    panel.querySelector('#progress-tours').textContent = String(data.completedTours);
    const achievements = [];
    if (data.visitedObjects >= 5) achievements.push('🌟 Explorador iniciante');
    if (data.visitedObjects >= 15) achievements.push('🌌 Cartógrafo cósmico');
    if (data.completedTours >= 1) achievements.push('🧭 Viajante guiado');
    if (data.quizzes >= 1 && data.bestTotal && data.bestScore === data.bestTotal) achievements.push('🏆 Desafio perfeito');
    panel.querySelector('#progress-achievements').textContent = achievements.length ? achievements.join(' · ') : 'Continue explorando para desbloquear conquistas.';
    panel.querySelector('#progress-reset').onclick = () => {
      state = empty();
      persist();
      panel.remove();
      openPanel();
    };
    panel.querySelector('.panel-close').focus();
  }

  app.progress = { recordVisit, recordQuiz, recordTour, summary, openPanel };
  const wrap = (name, callback) => {
    const original = global[name];
    if (typeof original !== 'function') return;
    global[name] = function (id, ...args) {
      const result = original.call(this, id, ...args);
      callback(id, args);
      return result;
    };
    if (app[name] === original) app[name] = global[name];
  };
  wrap('goGalaxy', id => recordVisit('galaxy:' + id));
  wrap('goSystem', id => recordVisit('system:' + id));
  wrap('selectBody', id => recordVisit('body:' + id));
  const originalSelectMoon = global.selectMoon;
  if (typeof originalSelectMoon === 'function') {
    global.selectMoon = function (id, ...args) { const result = originalSelectMoon.call(this, id, ...args); recordVisit('moon:' + id); return result; };
    app.selectMoon = global.selectMoon;
  }
  const button = document.getElementById('progressbtn');
  if (button) button.addEventListener('click', openPanel);
})(window);
