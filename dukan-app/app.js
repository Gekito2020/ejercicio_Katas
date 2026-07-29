// ============================================================
//  App Dukan · lógica principal (vanilla JS + localStorage)
// ============================================================

const STORE_KEY = 'dukanApp.v1';

// Estado persistente
let estado = cargarEstado();
let faseActiva = estado.faseActiva || 'ataque';

// ---------- Persistencia ----------
function cargarEstado() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || {};
  } catch {
    return {};
  }
}
function guardarEstado() {
  localStorage.setItem(STORE_KEY, JSON.stringify(estado));
}

// ---------- Utilidades ----------
const $ = (sel) => document.querySelector(sel);
const fmt = (n) => (Math.round(n * 10) / 10).toFixed(1);

function hoyISO() {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

// ============================================================
//  1) Navegación y detalle de fases
// ============================================================
function renderNav() {
  const nav = $('#fasesNav');
  nav.innerHTML = '';
  FASES.forEach((f) => {
    const btn = document.createElement('button');
    btn.className = 'fase-btn' + (f.id === faseActiva ? ' activa' : '');
    if (f.id === faseActiva) btn.style.background = f.color;
    btn.innerHTML = `
      <span class="num">Fase ${f.numero}</span>
      <span class="ico">${f.icono}</span>
      <span class="nom">${f.nombre}</span>`;
    btn.addEventListener('click', () => {
      faseActiva = f.id;
      estado.faseActiva = f.id;
      guardarEstado();
      renderNav();
      renderDetalle();
    });
    nav.appendChild(btn);
  });
}

function renderDetalle() {
  const f = FASES.find((x) => x.id === faseActiva);
  const det = $('#faseDetalle');
  det.style.borderTopColor = f.color;
  det.innerHTML = `
    <h2>${f.icono} Fase ${f.numero}: ${f.nombre}</h2>
    <p class="fase-lema" style="color:${f.color}">${f.lema}</p>
    <div class="fase-meta">
      <span class="chip">⏳ ${f.duracion}</span>
    </div>
    <p class="fase-objetivo">${f.objetivo}</p>
    <strong>Reglas de la fase</strong>
    <ul class="reglas">${f.reglas.map((r) => `<li>${r}</li>`).join('')}</ul>
    <div class="listas">
      <div class="lista-box ok">
        <h3>✅ Alimentos permitidos</h3>
        <ul>${f.permitidos.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>
      <div class="lista-box no">
        <h3>⛔ Alimentos prohibidos</h3>
        <ul>${f.prohibidos.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>
    </div>`;
}

// ============================================================
//  2) Control de peso
// ============================================================
function initPesoInputs() {
  $('#pesoInicial').value = estado.pesoInicial ?? '';
  $('#pesoObjetivo').value = estado.pesoObjetivo ?? '';
  $('#altura').value = estado.altura ?? '';
  $('#fechaRegistro').value = hoyISO();

  ['pesoInicial', 'pesoObjetivo', 'altura'].forEach((campo) => {
    $('#' + campo).addEventListener('input', (e) => {
      const v = parseFloat(e.target.value);
      estado[campo] = isNaN(v) ? null : v;
      guardarEstado();
      renderResumen();
      renderGrafica();
    });
  });
}

function registrarPeso() {
  const fecha = $('#fechaRegistro').value || hoyISO();
  const peso = parseFloat($('#pesoHoy').value);
  if (isNaN(peso) || peso <= 0) {
    alert('Introduce un peso válido.');
    return;
  }
  estado.registros = estado.registros || [];
  // Reemplazar si ya existe registro en esa fecha
  const idx = estado.registros.findIndex((r) => r.fecha === fecha);
  if (idx >= 0) estado.registros[idx].peso = peso;
  else estado.registros.push({ fecha, peso });
  estado.registros.sort((a, b) => a.fecha.localeCompare(b.fecha));
  // Primer registro define el peso inicial si no hay
  if (estado.pesoInicial == null) {
    estado.pesoInicial = peso;
    $('#pesoInicial').value = peso;
  }
  guardarEstado();
  $('#pesoHoy').value = '';
  renderResumen();
  renderGrafica();
  renderTabla();
}

function borrarRegistro(fecha) {
  estado.registros = (estado.registros || []).filter((r) => r.fecha !== fecha);
  guardarEstado();
  renderResumen();
  renderGrafica();
  renderTabla();
}

// ---------- Tarjetas resumen ----------
function renderResumen() {
  const cont = $('#resumenCards');
  const regs = estado.registros || [];
  const inicial = estado.pesoInicial;
  const objetivo = estado.pesoObjetivo;
  const actual = regs.length ? regs[regs.length - 1].peso : inicial;

  const cards = [];

  cards.push(card('Actual', actual != null ? fmt(actual) + ' kg' : '—'));

  if (inicial != null && actual != null) {
    const dif = actual - inicial;
    cards.push(
      card(
        'Desde el inicio',
        (dif > 0 ? '+' : '') + fmt(dif) + ' kg',
        dif <= 0 ? 'pos' : 'neg'
      )
    );
  } else {
    cards.push(card('Desde el inicio', '—'));
  }

  if (objetivo != null && actual != null) {
    const falta = actual - objetivo;
    cards.push(
      card(
        'Para el objetivo',
        falta <= 0 ? '¡Logrado! 🎉' : fmt(falta) + ' kg',
        falta <= 0 ? 'pos' : ''
      )
    );
    // % progreso
    if (inicial != null && inicial !== objetivo) {
      let pct = ((inicial - actual) / (inicial - objetivo)) * 100;
      pct = Math.max(0, Math.min(100, pct));
      cards.push(card('Progreso', Math.round(pct) + ' %', 'pos'));
    } else {
      cards.push(card('IMC', imcTexto(actual)));
    }
  } else {
    cards.push(card('Para el objetivo', '—'));
    cards.push(card('IMC', imcTexto(actual)));
  }

  cont.innerHTML = cards.join('');
}

function card(etq, valor, clase = '') {
  return `<div class="rcard">
    <span class="valor ${clase}">${valor}</span>
    <span class="etq">${etq}</span>
  </div>`;
}

function imcTexto(peso) {
  const h = estado.altura;
  if (!peso || !h) return '—';
  const m = h / 100;
  const imc = peso / (m * m);
  let cat = '';
  if (imc < 18.5) cat = 'bajo';
  else if (imc < 25) cat = 'normal';
  else if (imc < 30) cat = 'sobrepeso';
  else cat = 'obesidad';
  return `${fmt(imc)} · ${cat}`;
}

// ---------- Tabla de registros ----------
function renderTabla() {
  const tbody = $('#tablaRegistros tbody');
  const regs = estado.registros || [];
  const sinDatos = $('#sinDatos');
  tbody.innerHTML = '';
  if (!regs.length) {
    sinDatos.style.display = 'block';
    return;
  }
  sinDatos.style.display = 'none';
  // Mostrar de más reciente a más antiguo
  [...regs].reverse().forEach((r, i, arr) => {
    const prev = arr[i + 1]; // el anterior en el tiempo
    let deltaHtml = '—';
    if (prev) {
      const d = r.peso - prev.peso;
      const cls = d <= 0 ? 'delta-neg' : 'delta-pos';
      deltaHtml = `<span class="${cls}">${d > 0 ? '+' : ''}${fmt(d)}</span>`;
    }
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${formatFecha(r.fecha)}</td>
      <td>${fmt(r.peso)} kg</td>
      <td>${deltaHtml}</td>
      <td><button class="btn-borrar" title="Eliminar" data-fecha="${r.fecha}">🗑️</button></td>`;
    tbody.appendChild(tr);
  });
  tbody.querySelectorAll('.btn-borrar').forEach((b) =>
    b.addEventListener('click', () => borrarRegistro(b.dataset.fecha))
  );
}

function formatFecha(iso) {
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

// ---------- Gráfica (canvas puro, sin librerías) ----------
function renderGrafica() {
  const cv = $('#graficaPeso');
  const ctx = cv.getContext('2d');
  const W = cv.width;
  const H = cv.height;
  ctx.clearRect(0, 0, W, H);

  const regs = estado.registros || [];
  const pad = { top: 20, right: 20, bottom: 40, left: 45 };

  if (regs.length < 1) {
    ctx.fillStyle = '#8a9aa8';
    ctx.font = '15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Registra tu peso para ver la evolución', W / 2, H / 2);
    return;
  }

  // Rango de valores (incluye objetivo si existe)
  const valores = regs.map((r) => r.peso);
  if (estado.pesoObjetivo != null) valores.push(estado.pesoObjetivo);
  if (estado.pesoInicial != null) valores.push(estado.pesoInicial);
  let minY = Math.min(...valores);
  let maxY = Math.max(...valores);
  if (minY === maxY) { minY -= 1; maxY += 1; }
  const margen = (maxY - minY) * 0.1;
  minY -= margen; maxY += margen;

  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;
  const xAt = (i) =>
    pad.left + (regs.length === 1 ? plotW / 2 : (i / (regs.length - 1)) * plotW);
  const yAt = (v) => pad.top + (1 - (v - minY) / (maxY - minY)) * plotH;

  // Rejilla + etiquetas eje Y
  ctx.strokeStyle = '#eef2f5';
  ctx.fillStyle = '#8a9aa8';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const pasos = 4;
  for (let i = 0; i <= pasos; i++) {
    const v = minY + ((maxY - minY) * i) / pasos;
    const y = yAt(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();
    ctx.fillText(fmt(v), pad.left - 6, y);
  }

  // Línea de objetivo
  if (estado.pesoObjetivo != null) {
    const y = yAt(estado.pesoObjetivo);
    ctx.strokeStyle = '#e9a020';
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(W - pad.right, y);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#e9a020';
    ctx.textAlign = 'left';
    ctx.fillText('objetivo', pad.left + 4, y - 8);
  }

  // Línea de peso
  ctx.strokeStyle = '#2a9d8f';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  regs.forEach((r, i) => {
    const x = xAt(i), y = yAt(r.peso);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();

  // Puntos
  ctx.fillStyle = '#2a9d8f';
  regs.forEach((r, i) => {
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(r.peso), 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Etiquetas eje X (primera, última y alguna intermedia)
  ctx.fillStyle = '#8a9aa8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  const marcas = regs.length <= 6
    ? regs.map((_, i) => i)
    : [0, Math.floor(regs.length / 2), regs.length - 1];
  marcas.forEach((i) => {
    const [ , m, d] = regs[i].fecha.split('-');
    ctx.fillText(`${d}/${m}`, xAt(i), H - pad.bottom + 8);
  });
}

// ============================================================
//  3) Reset e inicialización
// ============================================================
function resetTodo() {
  if (!confirm('¿Seguro que quieres borrar todos tus datos (peso y ajustes)?')) return;
  localStorage.removeItem(STORE_KEY);
  estado = {};
  faseActiva = 'ataque';
  initPesoInputs();
  renderNav();
  renderDetalle();
  renderResumen();
  renderGrafica();
  renderTabla();
}

function init() {
  renderNav();
  renderDetalle();
  initPesoInputs();
  renderResumen();
  renderGrafica();
  renderTabla();
  $('#btnRegistrar').addEventListener('click', registrarPeso);
  $('#btnReset').addEventListener('click', resetTodo);
  $('#pesoHoy').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') registrarPeso();
  });
}

document.addEventListener('DOMContentLoaded', init);
