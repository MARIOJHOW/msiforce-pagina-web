// Conteúdo da página /fechaduras/intelbras. Sem JSX — só dados.
//
// Especificações conferidas nos datasheets da Intelbras em 21/12/2026. Preço,
// garantia e avaliações NÃO entram aqui escritos à mão: derivam de
// pages/CasaInteligente/dados.js, como no resto do site.
//
// Sem preço de equipamento, por decisão do dono (18/09/2026): a MSIFORCE não tem
// estoque e o valor do aparelho é combinado pelo WhatsApp.
import { PRECO_MINIMO } from '../pages/CasaInteligente/dados';

// Lista informada pelo dono em 21/12/2026. Parou de vender um modelo? Apague a
// linha dele: a tabela sai daqui. O * remete à nota do hub MCA, na página.
export const MODELOS_INTELBRAS = [
  { nome: 'FD 2000 D', tipo: 'Sobrepor', abre: 'Senha e tag', porta: '25 a 70 mm' },
  { nome: 'MFD 2020 D', tipo: 'Sobrepor', abre: 'Digital, senha, tag e app*', porta: '25 a 70 mm' },
  { nome: 'FR 221 V', tipo: 'Embutir, sem maçaneta', abre: 'Digital, senha e chave', porta: '35 a 55 mm' },
  { nome: 'MFD 3000 D', tipo: 'Embutir, com maçaneta', abre: 'Digital, senha e app*', porta: '30 a 60 mm' },
  { nome: 'MFD 3001 D', tipo: 'Embutir, sem maçaneta', abre: 'Digital, senha e app*', porta: '30 a 60 mm' },
  { nome: 'MFW 5000', tipo: 'Embutir, com maçaneta', abre: 'Digital, senha, tag, chave e app por Wi-Fi, sem hub', porta: '30 a 50 mm' },
  { nome: 'MFD 7000 D', tipo: 'Embutir, com maçaneta', abre: 'Digital, senha, tag, chave e app*', porta: '30 a 60 mm' },
  { nome: 'MFD 7001 D', tipo: 'Embutir, sem maçaneta', abre: 'Digital, senha, tag, chave e app*', porta: '30 a 60 mm' },
];

export const ETAPAS_INTELBRAS = [
  {
    img: '/intelbras/mfr-7001-pivotante.webp', w: 621, h: 810,
    alt: 'Teclado da fechadura Intelbras MFR 7001 V em porta pivotante de madeira',
    titulo: 'Escolha do modelo',
    texto: 'Você manda a foto da porta e recebe a indicação e o valor.',
  },
  {
    img: '/intelbras/furacao-gabarito.webp', w: 800, h: 600,
    alt: 'Furação com gabarito em porta de madeira protegida com fita',
    titulo: 'Furação com gabarito',
    texto: 'Protegemos a porta com fita e furamos na medida.',
  },
  {
    img: '/intelbras/testa-alinhada.webp', w: 800, h: 600,
    alt: 'Testa e trinco da fechadura de embutir alinhados na lateral da porta',
    titulo: 'Ajuste do fecho',
    texto: 'Alinhamos trinco e batente até a porta fechar firme.',
  },
  {
    img: '/intelbras/mfr-2020-lado-interno.webp', w: 800, h: 600,
    alt: 'Lado interno da fechadura Intelbras MFR 2020 com botão giratório',
    titulo: 'Cadastro e teste',
    texto: 'Cadastramos senhas e digitais e ensinamos a família a usar.',
  },
];

// A página renderiza a lista e deriva dela o JSON-LD de FAQPage. `link` é um
// atalho mostrado depois da resposta e fica fora do schema.
export const FAQ_INTELBRAS = [
  {
    p: 'Quanto custa instalar uma fechadura digital Intelbras?',
    r: `A instalação começa em R$ ${PRECO_MINIMO}, para modelo de sobrepor em porta de madeira comum. Com a foto da porta, passamos o valor fechado antes do serviço.`,
  },
  {
    p: 'E se a pilha acabar, fico trancado para fora?',
    r: 'Não. Os modelos da tabela usam 4 pilhas AA. Se elas acabarem, você liga um carregador portátil na entrada USB-C da fechadura e abre com a sua senha.',
  },
  {
    p: 'A fechadura Intelbras precisa de Wi-Fi?',
    r: 'Para abrir com senha, digital ou tag, não. Para abrir pelo app à distância, é preciso internet no local: a MFW 5000 conecta direto no Wi-Fi e os outros modelos com app usam o hub MCA.',
  },
  {
    p: 'Qual é a garantia?',
    r: 'Até 3 anos na fechadura comprada e instalada com a MSIFORCE, conforme o modelo. Confirmamos o prazo do seu modelo no orçamento.',
  },
  {
    p: 'Posso instalar em porta que pega sol e chuva?',
    r: 'Não é o indicado para os modelos desta página: prefira áreas cobertas e protegidas. Mande a foto da entrada para avaliarmos o seu caso.',
  },
  {
    p: 'Vocês instalam em porta de vidro?',
    r: 'Sim, com modelo próprio para vidro, que é colado em vez de furado.',
    link: { to: '/fechaduras/porta-de-vidro', texto: 'Veja como funciona em porta de vidro' },
  },
];
