// Páginas de instalação por região (/instalacao-fechadura-digital/:slug). Só dados.
// Extensão .js explícita: o prerender importa este arquivo em Node puro.
import { MSG_FECHADURA_COMBO } from '../lib/gatilhos.js';

/**
 * Criadas em 21/12/2026 para "instalação de fechadura digital no <bairro>".
 *
 * ⚠️ Cada página precisa de conteúdo que só ela tem. Trocar o nome do bairro num
 * texto igual é "doorway page" para o Google. Por isso cada região trata de uma
 * situação diferente: apartamento, porta antiga, ficar trancado, casa e empresa.
 *
 * ⚠️ `servicos` são atendimentos reais, conferidos na agenda do Instalador Elite em
 * 21/12/2026. Nunca publique nome, rua, número ou valor pago pelo cliente, e não
 * diga que foi no bairro da página quando foi num vizinho.
 * As fotos são de instalações da MSIFORCE, sem indicar o bairro em que foram feitas.
 *
 * Região nova aqui já entra nas rotas e no prerender; o sitemap.xml é manual.
 */
const msgRegiao = (local) => `${MSG_FECHADURA_COMBO} Estou ${local}.`;

export const REGIOES_DATA = {
  tatuape: {
    slug: 'tatuape',
    nome: 'Tatuapé',
    local: 'no Tatuapé',
    area: { '@type': 'Place', name: 'Tatuapé, São Paulo' },
    descricao: (preco) => `Instalação de fechadura digital no Tatuapé a partir de R$ ${preco}. Veja o que conferir na porta e no condomínio antes. Orçamento por foto no WhatsApp.`,
    sub: 'Para apartamento, casa ou escritório. Mande a foto da porta e saiba qual fechadura serve e quanto custa instalar.',
    foto: { src: '/antes-depois-sobrepor-depois.webp', w: 600, h: 800, alt: 'Fechadura digital de sobrepor instalada pela MSIFORCE em porta branca, acima da maçaneta' },
    guia: {
      titulo: 'Mora em apartamento? Confira isto antes',
      itens: [
        { titulo: 'A regra do condomínio', texto: 'Alguns prédios têm padrão para o lado da porta que dá para o corredor. Pergunte ao síndico se há restrição de cor ou modelo.' },
        { titulo: 'Se a porta é corta-fogo', texto: 'Ela costuma ter uma plaqueta de identificação na lateral. Se tiver, mande a foto da plaqueta: esse tipo de porta não deve ser furado sem confirmação.' },
        { titulo: 'A porta de serviço', texto: 'Quem troca só a social continua andando com a chave da outra. Mande foto das duas e fazemos o orçamento junto.' },
        { titulo: 'Se o imóvel é alugado', texto: 'Combine com o proprietário. O modelo de sobrepor é o mais indicado, porque mexe menos na porta e pode ir com você na mudança.' },
      ],
      link: { to: '/fechaduras/porta-de-apartamento', texto: 'Guia completo para porta de apartamento' },
    },
    servicosTitulo: 'Serviço recente perto do Tatuapé',
    servicos: [
      { onde: 'Vila Formosa, bairro vizinho', quando: 'Novembro de 2026', texto: 'Fornecimento e instalação de uma fechadura Intelbras MFD 2020 D, modelo de sobrepor.' },
    ],
    faq: [
      { p: 'Dá para instalar sem trocar a fechadura que já existe?', r: 'Na maioria das portas de apartamento, sim. A fechadura de sobrepor fica acima da maçaneta e a de chave continua funcionando. A foto da porta mostra se há espaço.' },
      { p: 'Preciso avisar a portaria?', r: 'Sim. Libere a entrada do técnico e confira o horário em que o prédio permite serviços. Marcamos dentro desse horário.' },
      { p: 'Alugo o apartamento por temporada. Qual modelo serve?', r: 'Um que permita criar e apagar senhas para cada hóspede, de preferência pelo aplicativo.', link: { to: '/fechadura-airbnb', texto: 'Veja a página de fechadura para Airbnb' } },
    ],
    chamada: 'Vai instalar no Tatuapé?',
  },

  mooca: {
    slug: 'mooca',
    nome: 'Mooca',
    local: 'na Mooca',
    area: { '@type': 'Place', name: 'Mooca, São Paulo' },
    descricao: (preco) => `Instalação de fechadura digital na Mooca a partir de R$ ${preco}. Porta antiga, grossa ou de sobrado? Mande a foto e a espessura no WhatsApp e receba o orçamento.`,
    sub: 'Porta antiga de sobrado ou porta de apartamento novo: cada uma pede um tipo de fechadura. Mande a foto e indicamos a certa.',
    foto: { src: '/intelbras/sobrepor-pivotante.webp', w: 800, h: 600, alt: 'Fechadura digital de sobrepor instalada pela MSIFORCE em porta de madeira com puxador' },
    guia: {
      titulo: 'Porta antiga aceita fechadura digital?',
      intro: 'Quase sempre. A Mooca ainda tem muitas casas e sobrados, e neles a porta costuma pedir quatro cuidados.',
      itens: [
        { titulo: 'Meça a espessura', texto: 'Abra a porta e meça a lateral com uma régua. Porta grossa pode precisar de parafusos mais longos que os da caixa.' },
        { titulo: 'Veja se ela raspa ou empena', texto: 'Se você precisa puxar ou empurrar para trancar, a porta deve ser ajustada antes. Desalinhada, ela força o trinco da fechadura nova.' },
        { titulo: 'Mostre os furos antigos', texto: 'Mande foto dos dois lados. Assim conferimos se a fechadura nova cobre a marca da antiga ou se vai precisar de acabamento.' },
        { titulo: 'Porta que pega chuva e sol', texto: 'Muitos modelos são feitos só para ambiente interno. Se a porta dá direto para a rua, avise para indicarmos um modelo adequado.' },
      ],
      link: { to: '/fechaduras/porta-pivotante', texto: 'Guia para porta pivotante e de madeira maciça' },
    },
    servicosTitulo: 'Serviço recente perto da Mooca',
    servicos: [
      { onde: 'Jardim Avelino, na região da Vila Prudente', quando: 'Novembro de 2026', texto: 'Duas fechaduras no mesmo endereço, uma de embutir e uma de sobrepor. A de sobrepor, uma Yale, precisou de adaptação nos parafusos porque a porta tinha 55 mm de espessura.' },
    ],
    faq: [
      { p: 'Minha porta é muito grossa. Dá para instalar?', r: 'Na maioria dos casos, sim. Cada modelo tem uma faixa de espessura, e às vezes basta trocar os parafusos. Mande a medida junto com a foto para confirmarmos.' },
      { p: 'Preciso trocar a porta antiga?', r: 'Só se ela estiver podre, rachada ou sem firmeza no ponto da fechadura. Se a madeira estiver boa, ela fica.' },
      { p: 'Embutir ou sobrepor: qual é melhor para sobrado?', r: 'Embutir fica mais discreto, mas exige cortar a madeira e leva de 2 a 3 horas. Sobrepor mexe menos na porta e costuma levar menos de 1 hora. A espessura e o estado da madeira decidem.' },
    ],
    chamada: 'Vai instalar na Mooca?',
  },

  penha: {
    slug: 'penha',
    nome: 'Penha',
    local: 'na Penha',
    area: { '@type': 'Place', name: 'Penha, São Paulo' },
    descricao: (preco) => `Instalação de fechadura digital na Penha e na Vila Matilde a partir de R$ ${preco}. Ficou trancado para fora? Abrimos a porta e instalamos. Chame no WhatsApp.`,
    sub: 'Instalamos a fechadura que você já comprou ou levamos uma. Se você está trancado para fora, também abrimos a porta.',
    foto: { src: '/antes-depois-embutir-depois.webp', w: 600, h: 800, alt: 'Fechadura digital de embutir instalada pela MSIFORCE em porta branca, vista de lado' },
    urgencia: true,
    guia: {
      titulo: 'Perdeu a chave ou a fechadura travou?',
      intro: 'O melhor caminho depende do que aconteceu.',
      itens: [
        { titulo: 'Perdeu a chave comum', texto: 'Abrimos a porta e, se você quiser, já instalamos uma fechadura digital no lugar. Avise no primeiro contato para o técnico levar o modelo.' },
        { titulo: 'A digital apagou', texto: 'Muitos modelos têm contato para uma bateria de 9 V do lado de fora. Encoste a bateria, digite a senha e troque as pilhas assim que entrar.' },
        { titulo: 'Ela abre, mas falha', texto: 'Provavelmente é caso de conserto, não de troca. Trinco desalinhado e pilha fraca são causas comuns.' },
        { titulo: 'Para não ficar trancado de novo', texto: 'Deixe a chave mecânica com alguém de confiança, se o modelo tiver, e troque as pilhas no primeiro aviso.' },
      ],
      link: { to: '/manutencao-fechadura-digital', texto: 'Conserto e manutenção de fechadura digital' },
    },
    servicosTitulo: 'Serviços recentes na Penha e na Vila Matilde',
    servicos: [
      { onde: 'Vila Santana, na Penha', quando: 'Dezembro de 2026', texto: 'Abertura emergencial à noite, com uma fechadura Papaiz SL140 B colocada no mesmo atendimento.' },
      { onde: 'Vila Matilde', quando: 'Dezembro de 2026', texto: 'Instalação de uma fechadura Yale de embutir.' },
    ],
    faq: [
      { p: 'Vocês abrem a porta e instalam a digital no mesmo dia?', r: 'Sim, se tivermos em mãos um modelo que sirva na sua porta. Mande a foto da porta já no primeiro contato.' },
      { p: 'Vocês atendem à noite na Penha?', r: 'O atendimento de emergência funciona 24 horas, conforme a disponibilidade do técnico. Instalação sem urgência é feita com hora marcada.' },
      { p: 'Comprei a fechadura pela internet. Vocês instalam?', r: 'Sim. Você paga só a mão de obra. Antes de abrir a embalagem, mande o modelo e a foto da porta para confirmarmos se serve. Se não servir, fica mais fácil trocar na loja.' },
    ],
    chamada: 'Vai instalar na Penha?',
  },

  guarulhos: {
    slug: 'guarulhos',
    nome: 'Guarulhos',
    local: 'em Guarulhos',
    area: { '@type': 'City', name: 'Guarulhos' },
    descricao: (preco) => `Instalação de fechadura digital em Guarulhos a partir de R$ ${preco}, para casa, apartamento e empresa. Também configuramos a sua. Orçamento por foto no WhatsApp.`,
    sub: 'Para casa, apartamento e empresa. Você manda a foto da porta e o bairro, e recebe o valor antes da visita.',
    foto: { src: '/intelbras/mfr-7001-lado-interno.webp', w: 800, h: 600, alt: 'Lado interno de fechadura digital de embutir instalada pela MSIFORCE em porta de madeira com puxador' },
    guia: {
      titulo: 'O que você precisa em Guarulhos?',
      itens: [
        { titulo: 'Fechadura nova em casa', texto: 'Indicamos o modelo pela foto da porta, instalamos e cadastramos as senhas e digitais da família.' },
        { titulo: 'Só instalar a que você comprou', texto: 'Trabalhamos com várias marcas e você paga só a mão de obra. Mande o modelo para confirmarmos se serve na porta.' },
        { titulo: 'Só configurar', texto: 'Mudou de casa, esqueceu a senha principal ou quer apagar usuários antigos? Fazemos a configuração sem trocar a fechadura.' },
        { titulo: 'Controlar a entrada da empresa', texto: 'Para muita gente passando na mesma porta, um leitor facial com fechadura eletroímã costuma funcionar melhor que uma fechadura residencial.' },
      ],
      link: { to: '/servicos/acesso', texto: 'Controle de acesso para empresas e condomínios' },
    },
    servicosTitulo: 'Serviços recentes em Guarulhos',
    servicos: [
      { onde: 'Jardim Zaira', quando: 'Dezembro de 2026', texto: 'Instalação de uma fechadura Papaiz de embutir em porta com batente de ferro.' },
      { onde: 'Vila Alzira', quando: 'Outubro de 2026', texto: 'Fechadura Intelbras MFD 3000 D, de embutir, fornecida, instalada e configurada.' },
      { onde: 'Jardim Flor da Montanha', quando: 'Novembro de 2026', texto: 'Configuração de uma fechadura Samsung que o cliente já tinha.' },
      { onde: 'Empresa em Guarulhos', quando: 'Dezembro de 2026', texto: 'Controle de acesso em porta de madeira, com terminal facial, fechadura eletroímã, cadastro dos usuários e treinamento.' },
    ],
    bairros: ['Centro', 'Vila Augusta', 'Jardim Flor da Montanha', 'Picanço', 'Vila Rosália', 'Vila Galvão', 'Bonsucesso', 'Pimentas', 'Cumbica'],
    faq: [
      { p: 'Vocês atendem todos os bairros de Guarulhos?', r: 'Sim. Saímos de Itaquera, na zona leste de São Paulo. Mande o bairro ou o CEP para combinarmos o dia e o horário.' },
      { p: 'O valor muda por ser em Guarulhos?', r: 'O que mais muda o valor é o tipo de porta e de fechadura. Você recebe o valor total pelo WhatsApp e só agenda se concordar.' },
      { p: 'Instalam em loja ou escritório com porta de vidro?', r: 'Sim, com modelo próprio para vidro, que é colado em vez de parafusado.', link: { to: '/fechaduras/porta-de-vidro', texto: 'Veja como funciona em porta de vidro' } },
    ],
    chamada: 'Vai instalar em Guarulhos?',
  },
};

export const REGIOES = Object.values(REGIOES_DATA);
export const rotaRegiao = (slug) => `/instalacao-fechadura-digital/${slug}`;
export const msgDaRegiao = (slug) => msgRegiao(REGIOES_DATA[slug].local);
