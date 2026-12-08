import { API_BASE } from './api';

// ═══════════════════════════════════════════════════
// Código de campanha (ref) — atribuição por UTM
// ═══════════════════════════════════════════════════
//
// Todo link de campanha (Instagram, Facebook, Google Meu Negócio, Ads...) leva
// `?utm_source=...&utm_campaign=...`. Daqui sai um código curto, ex.: `meta-fech01`,
// que `linkWhatsApp()` anexa à mensagem como "(ref: meta-fech01)". O bot lê esse trecho
// e grava em `leads.campanha` — ver `extrairRef()` em services/texto.js no repo do bot.
// Mudar o formato aqui exige mudar lá também.

const CHAVE_REF = 'msi_ref';
const MAX_PARTE = 20;

/** minúsculo, sem acento, só [a-z0-9-], sem hífen nas pontas. */
function limpar(valor) {
  return String(valor || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, MAX_PARTE)
    .replace(/-+$/g, '');
}

/**
 * Monta o código a partir dos parâmetros da URL: `utm_source-utm_campaign`.
 * Sem `utm_campaign` não há campanha para atribuir → null (só `utm_source` é ambíguo demais).
 */
export function montarRef(params) {
  const campanha = limpar(params.get('utm_campaign'));
  if (!campanha) return null;
  const fonte = limpar(params.get('utm_source'));
  return fonte ? `${fonte}-${campanha}` : campanha;
}

/** Guarda o código da URL atual na sessão: a URL perde o UTM na troca de rota do SPA. */
export function capturarRef() {
  if (typeof window === 'undefined') return;
  const ref = montarRef(new URLSearchParams(window.location.search));
  if (!ref) return;
  try {
    window.sessionStorage.setItem(CHAVE_REF, ref);
  } catch {
    // aba anônima/privacidade restrita: perde só a atribuição das rotas seguintes
  }
}

/**
 * Código de campanha desta sessão, ou null. A URL vem ANTES do sessionStorage pelo mesmo
 * motivo de `veioDeAds()`: o href é montado no render, antes do efeito de captura rodar.
 */
export function refAtual() {
  if (typeof window === 'undefined') return null;
  const daUrl = montarRef(new URLSearchParams(window.location.search));
  if (daUrl) return daUrl;
  try {
    return window.sessionStorage.getItem(CHAVE_REF);
  } catch {
    return null;
  }
}

// ═══════════════════════════════════════════════════
// Código do clique no anúncio (gclid) — conversão offline do Google Ads
// ═══════════════════════════════════════════════════
//
// O Google Ads anexa `gclid` (ou `gbraid`/`wbraid` no iOS) à URL de todo clique de anúncio.
// `linkWhatsApp()` leva o valor na mensagem como "(gclid: <valor>)"; o bot extrai, grava em
// `leads.gclid` e o CRM devolve ao Google só as conversas que de fato chegaram — ver
// extrairGclid() em services/texto.js no repo do bot. Mudar o formato aqui exige mudar lá.
//
// O valor DIFERENCIA maiúsculas: não passe por `limpar()` nem por toLowerCase.

const CHAVE_CLIQUE = 'msi_clique';
const REGEX_CLIQUE = /^[A-Za-z0-9_-]{20,200}$/;
const TIPOS_CLIQUE = ['gclid', 'gbraid', 'wbraid']; // ordem = prioridade

/** { valor, tipo } do clique na URL, ou null. Rejeita qualquer valor fora do padrão. */
export function montarClique(params) {
  for (const tipo of TIPOS_CLIQUE) {
    const valor = params.get(tipo);
    if (valor && REGEX_CLIQUE.test(valor)) return { valor, tipo };
  }
  return null;
}

/** Guarda o clique da URL atual na sessão: a URL perde o parâmetro na troca de rota do SPA. */
export function capturarClique() {
  if (typeof window === 'undefined') return;
  const clique = montarClique(new URLSearchParams(window.location.search));
  if (!clique) return;
  try {
    window.sessionStorage.setItem(CHAVE_CLIQUE, JSON.stringify(clique));
  } catch {
    // aba anônima/privacidade restrita: perde só a atribuição das rotas seguintes
  }
  codigoCliqueAtual(); // já registra o código curto na API, antes do primeiro clique no WhatsApp
}

/** Clique desta sessão ({ valor, tipo }) ou null. A URL vem ANTES do sessionStorage (ver refAtual). */
export function cliqueAtual() {
  if (typeof window === 'undefined') return null;
  const daUrl = montarClique(new URLSearchParams(window.location.search));
  if (daUrl) return daUrl;
  try {
    const salvo = JSON.parse(window.sessionStorage.getItem(CHAVE_CLIQUE) || 'null');
    return salvo && REGEX_CLIQUE.test(salvo.valor) && TIPOS_CLIQUE.includes(salvo.tipo) ? salvo : null;
  } catch {
    return null;
  }
}

// ═══════════════════════════════════════════════════
// Código curto do clique — esconde o gclid da mensagem do WhatsApp
// ═══════════════════════════════════════════════════
//
// O gclid tem ~100 caracteres e aparecia na caixa de mensagem do cliente. Agora o site gera
// um código de 6 caracteres ("#K7Q2XA"), guarda { gclid, tipo, campanha } na API do bot
// (POST /api/clique, ver routes/clique.js) e leva só o código na mensagem. O bot troca o código
// pelos dados reais (marcarOrigem em services/redis.js). Alfabeto e tamanho têm de bater com
// REGEX_CODIGO_CLIQUE em services/texto.js. Se o registro falhar, o link volta ao formato
// antigo, com o gclid na mensagem: a atribuição nunca depende só deste caminho.

const CHAVE_CODIGO = 'msi_codigo';
const ALFABETO_CODIGO = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 letras/números, sem 0 O 1 I L
const REGEX_CODIGO = /^[A-HJ-NP-Z2-9]{6}$/;
const TENTATIVAS_REGISTRO = 3;

let registro = null; // { valor, codigo, falhou? } — memória cobre sessionStorage bloqueado

function gerarCodigo() {
  const bytes = new Uint8Array(6);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => ALFABETO_CODIGO[b % 32]).join('');
}

function lerRegistro(valor) {
  if (registro && registro.valor === valor) return registro;
  try {
    const salvo = JSON.parse(window.sessionStorage.getItem(CHAVE_CODIGO) || 'null');
    if (salvo && salvo.valor === valor && REGEX_CODIGO.test(salvo.codigo)) {
      registro = salvo;
      return registro;
    }
  } catch {
    // sessionStorage indisponível: segue só com a memória
  }
  return null;
}

function gravarRegistro() {
  try {
    window.sessionStorage.setItem(CHAVE_CODIGO, JSON.stringify(registro));
  } catch {
    // sem sessionStorage: o registro em memória basta para esta página
  }
}

async function enviarRegistro(reg, clique) {
  const corpo = { codigo: reg.codigo, valor: clique.valor, tipo: clique.tipo };
  const ref = refAtual();
  if (ref) corpo.ref = ref;
  for (let i = 0; i < TENTATIVAS_REGISTRO; i++) {
    try {
      const resp = await fetch(`${API_BASE}/api/clique`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(corpo),
        keepalive: true,
      });
      if (resp.ok) return;
      if (resp.status === 400) break; // dado recusado: repetir não adianta
    } catch {
      // rede instável: tenta de novo
    }
    if (i < TENTATIVAS_REGISTRO - 1) await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
  }
  // Não registrou: os próximos links voltam ao gclid inteiro na mensagem.
  reg.falhou = true;
  gravarRegistro();
}

/**
 * Código curto do clique desta sessão, ou null (sem clique de anúncio, ou registro que falhou).
 * Cria e registra o código na primeira chamada: o href do WhatsApp é montado no render,
 * antes de qualquer efeito rodar, então não dá para esperar `capturarClique()`.
 */
export function codigoCliqueAtual() {
  if (typeof window === 'undefined' || !window.crypto?.getRandomValues) return null;
  const clique = cliqueAtual();
  if (!clique) return null;
  const existente = lerRegistro(clique.valor);
  if (existente) return existente.falhou ? null : existente.codigo;

  registro = { valor: clique.valor, codigo: gerarCodigo() };
  gravarRegistro();
  enviarRegistro(registro, clique);
  return registro.codigo;
}
