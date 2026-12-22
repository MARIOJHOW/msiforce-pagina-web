// ═══════════════════════════════════════════════════
// Frases que o BOT reconhece. Fonte única.
//
// Mudar a redação aqui exige mudar os gatilhos no repo do bot:
//   whatsapp-bot-eletrica/services/fechadura.js     (funil da fechadura)
//   whatsapp-bot-eletrica/services/gatilhos-site.js (acesso e automação)
// Se divergirem, o lead cai no menu genérico em vez do funil — e ninguém
// percebe. `npm run build && node tools/valida-ctas.mjs` checa isso.
// ═══════════════════════════════════════════════════

export const MSG_FECHADURA_COMBO = 'Olá! Vim pela página da Fechadura Digital. Quero mais informações!';

// Página /fechaduras/intelbras. A frase do gatilho vai inteira na frente (o bot casa por
// `includes`); a marca viaja no fim, para o atendente saber de qual página o cliente veio.
export const MSG_FECHADURA_INTELBRAS = `${MSG_FECHADURA_COMBO} Tenho interesse em fechadura Intelbras.`;
export const MSG_FECHADURA_INTELBRAS_PRECO = `${MSG_FECHADURA_COMBO} Quero saber o preço de um modelo Intelbras.`;

// Página /manutencao-fechadura-digital. O bot ainda não tem funil de manutenção: esta frase
// cai no menu principal, de propósito. Não use a frase da "página da Fechadura Digital", que
// abriria o funil de venda, nem a palavra "instalação", que abriria o de instalação.
export const MSG_FECHADURA_MANUTENCAO = 'Olá, vim pelo site da MSIFORCE e preciso de manutenção na minha fechadura digital.';

// Cabeçalho e rodapé aparecem em todas as páginas. Nas de fechadura, mandam a frase do
// funil da fechadura; nas demais, a frase geral (que cai no menu do bot).
export const MSG_GERAL = 'Olá, vim pelo site da MSIFORCE e gostaria de solicitar uma consultoria.';
export const msgGeralDaRota = (pathname = '') => {
  if (pathname === '/fechaduras/intelbras') return MSG_FECHADURA_INTELBRAS;
  if (pathname === '/manutencao-fechadura-digital') return MSG_FECHADURA_MANUTENCAO;
  return /^\/(instalacao-fechadura-digital|fechaduras\/)/.test(pathname) ? MSG_FECHADURA_COMBO : MSG_GERAL;
};

export const MSG_FECHADURA_INSTALACAO =
  'Olá! Eu já tenho uma fechadura digital e gostaria de contratar APENAS o serviço de instalação profissional da MsiForce.';

export const msgFechaduraModelo = (modelo) =>
  `Olá! Gostaria de um orçamento do pacote completo: Fechadura ${modelo} + Instalação MsiForce.`;

// Usada na /automacao: quem clica está na página de automação, então dizer
// "vim pela página da Fechadura Digital" seria incoerente com o que ele viu.
export const MSG_FECHADURA_AUTOMACAO = 'Olá! Quero uma fechadura digital inteligente para minha casa.';

// Abre o funil de abertura emergencial do bot (services/abertura-emergencial.js, gatilho 'abertura emergencial').
export const MSG_ABERTURA_EMERGENCIAL = 'Preciso de abertura emergencial da minha fechadura digital';

// Landing /reparos-eletricos (Google Ads). O bot abre a entrada de reparo (menus.js → MSG_REPARO_ELETRICO)
// por esta frase: gatilho em whatsapp-bot-eletrica/services/gatilhos-site.js (ehPedidoReparoEletrico).
export const MSG_REPAROS_ELETRICOS = 'Olá, vim pelo site da MSIFORCE e preciso de um eletricista para um reparo.';

export const MSG_ACESSO_CORPORATIVO = 'Olá! Preciso de controle de acesso para minha empresa ou condomínio.';

export const MSG_AUTOMACAO_PROJETO = 'Olá! Vim pela página de Automação e quero um projeto para minha casa.';

// CTAs da vitrine de planos. A frase "apenas o serviço de instalação" é o que
// GATILHOS_INSTALACAO reconhece em fechadura.js — sem ela o lead cai no menu
// genérico. O nome do plano viaja como texto livre para o atendimento ler; o
// bot não distingue um plano do outro (decisão registrada no spec).
export const msgPlanoInstalacao = (plano) =>
  `Olá! Quero o Plano ${plano} — apenas o serviço de instalação da minha fechadura digital.`;

// CTAs dos pacotes da seção Airbnb. Mantêm literalmente a frase
// "Vim pela página da Fechadura Digital" porque é ela que GATILHOS_COMBO
// reconhece em fechadura.js; uma frase nova cairia no menu genérico. O nome do
// pacote viaja como texto livre para o atendimento ler.
export const msgPacoteAirbnb = (pacote) =>
  `Olá! Vim pela página da Fechadura Digital. Quero o pacote ${pacote} para meu imóvel de locação por temporada.`;
