// Páginas de instalação por região (/instalacao-fechadura-digital/:slug). Só dados.
// Extensão .js explícita: o prerender importa este arquivo em Node puro.
import { MSG_FECHADURA_COMBO } from '../lib/gatilhos.js';

/**
 * Criadas em 21/12/2026 para "instalação de fechadura digital no <bairro>".
 *
 * ⚠️ Cada página precisa de conteúdo que só ela tem. Trocar o nome do bairro num
 * texto igual é "doorway page" para o Google. Por isso cada região trata de uma
 * situação diferente: apartamento, porta antiga, ficar trancado, casa e empresa,
 * escolher o modelo pela família e trocar mais de uma porta.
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
    chapeu: 'Tatuapé · Jardim Anália Franco',
    local: 'no Tatuapé',
    area: [
      { '@type': 'Place', name: 'Tatuapé, São Paulo' },
      { '@type': 'Place', name: 'Jardim Anália Franco, São Paulo' },
    ],
    descricao: (preco) => `Instalação de fechadura digital no Tatuapé e no Anália Franco a partir de R$ ${preco}. Veja o que conferir na porta e no condomínio. Orçamento por foto no WhatsApp.`,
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
      { onde: 'Vila Formosa, vizinha do Jardim Anália Franco', quando: 'Novembro de 2026', texto: 'Fornecimento e instalação de uma fechadura Intelbras MFD 2020 D, modelo de sobrepor.' },
    ],
    faq: [
      { p: 'Vocês atendem o Jardim Anália Franco?', r: 'Sim. Atendemos o Tatuapé e o Jardim Anália Franco, com hora marcada. Mande o endereço e a foto da porta para combinarmos o dia.' },
      { p: 'Dá para instalar sem trocar a fechadura que já existe?', r: 'Na maioria das portas de apartamento, sim. A fechadura de sobrepor fica acima da maçaneta e a de chave continua funcionando. A foto da porta mostra se há espaço.' },
      { p: 'Preciso avisar a portaria?', r: 'Sim. Libere a entrada do técnico e confira o horário em que o prédio permite serviços. Marcamos dentro desse horário.' },
      { p: 'Alugo o apartamento por temporada. Qual modelo serve?', r: 'Um que permita criar e apagar senhas para cada hóspede, de preferência pelo aplicativo.', link: { to: '/fechadura-airbnb', texto: 'Veja a página de fechadura para Airbnb' } },
    ],
    chamada: 'Vai instalar no Tatuapé?',
  },

  mooca: {
    slug: 'mooca',
    nome: 'Mooca',
    chapeu: 'Mooca · Água Rasa',
    local: 'na Mooca',
    area: [
      { '@type': 'Place', name: 'Mooca, São Paulo' },
      { '@type': 'Place', name: 'Água Rasa, São Paulo' },
    ],
    descricao: (preco) => `Instalação de fechadura digital na Mooca e na Água Rasa a partir de R$ ${preco}. Porta antiga ou grossa? Mande a foto e a espessura no WhatsApp.`,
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
      { p: 'Vocês atendem a Água Rasa?', r: 'Sim. Atendemos a Mooca e a Água Rasa, com hora marcada. Mande o endereço, a foto e a espessura da porta.' },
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

  'vila-formosa-carrao': {
    slug: 'vila-formosa-carrao',
    nome: 'Vila Formosa e Carrão',
    titulo: 'Fechadura Digital na Vila Formosa e no Carrão',
    local: 'na Vila Formosa e no Carrão',
    localPessoa: 'na região da Vila Formosa e do Carrão',
    area: [
      { '@type': 'Place', name: 'Vila Formosa, São Paulo' },
      { '@type': 'Place', name: 'Carrão, São Paulo' },
    ],
    descricao: (preco) => `Fechadura digital na Vila Formosa e no Carrão, com instalação a partir de R$ ${preco}. Ajudamos a escolher o modelo certo para a sua família. Orçamento no WhatsApp.`,
    sub: 'Ainda não comprou a fechadura? Conte quem usa a porta e mande uma foto. Indicamos o modelo, fornecemos e instalamos.',
    foto: { src: '/intelbras/mfr-2020-sobrepor.webp', w: 800, h: 800, alt: 'Fechadura digital Intelbras de sobrepor instalada pela MSIFORCE em porta branca, com o teclado aceso' },
    guia: {
      titulo: 'Escolha pelo jeito que sua família entra em casa',
      intro: 'O melhor modelo depende de quem abre a porta todo dia.',
      itens: [
        { titulo: 'Crianças e idosos', texto: 'A digital costuma ser o mais fácil, porque não é preciso lembrar senha. Se o dedo de alguém não for bem lido, cadastre também uma tag.' },
        { titulo: 'Diarista, cuidador ou visita', texto: 'Crie uma senha só para a pessoa e apague quando ela não precisar mais entrar. Não é preciso trocar o segredo da porta.' },
        { titulo: 'Quem abre a porta de longe', texto: 'Escolha um modelo com aplicativo. Alguns precisam de um aparelho extra, o hub, ligado ao Wi-Fi da casa.' },
        { titulo: 'Quem quer gastar menos', texto: 'Um modelo de sobrepor só com senha ou tag já resolve. A instalação também é a mais simples.' },
      ],
      link: { to: '/fechaduras/intelbras', texto: 'Compare os modelos Intelbras que instalamos' },
    },
    servicosTitulo: 'Serviço recente na Vila Formosa',
    servicos: [
      { onde: 'Vila Formosa', quando: 'Novembro de 2026', texto: 'O cliente comprou a fechadura e a instalação com a gente. O modelo foi a Intelbras MFD 2020 D, de sobrepor, que abre com digital, senha e tag.' },
    ],
    faq: [
      { p: 'Vocês vendem a fechadura ou só instalam?', r: 'Os dois. Você pode comprar a fechadura com a gente, já com a instalação, ou pagar só a mão de obra se já tiver a sua.' },
      { p: 'Comprar com vocês muda a garantia?', r: 'Nas marcas que representamos, sim. A garantia da Intelbras e da Papaiz pode chegar a 3 anos, conforme o modelo, e a da EZVIZ passa de 1 para 2 anos. Vale para a fechadura comprada e instalada com a gente.' },
      { p: 'Quantas pessoas posso cadastrar?', r: 'O limite muda conforme o modelo. Diga quantas pessoas usam a porta e indicamos um que atenda. O cadastro das senhas e digitais é feito na instalação.' },
    ],
    chamada: 'Quer ajuda para escolher a fechadura?',
  },

  'vila-prudente': {
    slug: 'vila-prudente',
    nome: 'Vila Prudente',
    local: 'na Vila Prudente',
    area: { '@type': 'Place', name: 'Vila Prudente, São Paulo' },
    descricao: (preco) => `Instalação de fechadura digital na Vila Prudente e no Jardim Avelino a partir de R$ ${preco}. Vai trocar mais de uma porta? Mande as fotos e receba um orçamento só.`,
    sub: 'Uma porta ou a casa inteira. Mande a foto de cada porta e receba um orçamento só, com o modelo indicado para cada uma.',
    foto: { src: '/antes-depois-fechadura.webp', w: 800, h: 1000, alt: 'Antes e depois: porta de madeira com fechadura comum e, depois, com fechadura digital instalada pela MSIFORCE' },
    guia: {
      titulo: 'Qual fechadura vai em cada porta?',
      intro: 'As portas da mesma casa podem pedir modelos diferentes.',
      itens: [
        { titulo: 'Porta da sala', texto: 'É a mais usada. Se a madeira tiver espessura para isso, a de embutir fica mais discreta e reúne mais formas de abrir.' },
        { titulo: 'Porta da cozinha ou dos fundos', texto: 'Um modelo de sobrepor costuma bastar. Ele pode ficar junto com a fechadura que já existe.' },
        { titulo: 'Quarto ou escritório em casa', texto: 'Serve para guardar documentos ou separar o trabalho. Confira se dá para abrir por dentro sem senha.' },
        { titulo: 'Portão da rua', texto: 'Portão de ferro ou exposto à chuva é outro serviço, com material próprio. Mande a foto para avaliarmos.' },
      ],
      link: { to: '/fechaduras/porta-de-apartamento', texto: 'Sua porta é de apartamento? Veja o guia' },
    },
    servicosTitulo: 'Serviço recente na região da Vila Prudente',
    servicos: [
      { onde: 'Jardim Avelino', quando: 'Novembro de 2026', texto: 'Instalamos duas fechaduras digitais na mesma visita, uma de embutir e uma de sobrepor.' },
    ],
    faq: [
      { p: 'Dá para instalar duas fechaduras no mesmo dia?', r: 'Sim, na maioria dos casos. A de sobrepor costuma levar menos de 1 hora e a de embutir, de 2 a 3 horas. Reservamos o tempo certo quando você manda as fotos.' },
      { p: 'Posso usar a mesma senha em todas as portas?', r: 'Pode, se os modelos aceitarem senhas do mesmo tamanho. Cada fechadura é cadastrada separadamente, e fazemos isso com você na instalação.' },
      { p: 'Vou me mudar para um apartamento novo. Quando instalar?', r: 'O ideal é depois de receber as chaves e antes da mudança. Antes de furar a porta, confira o manual do proprietário e as regras do condomínio.' },
    ],
    chamada: 'Vai instalar na Vila Prudente?',
  },
};

export const REGIOES = Object.values(REGIOES_DATA);
export const rotaRegiao = (slug) => `/instalacao-fechadura-digital/${slug}`;
export const msgDaRegiao = (slug) => msgRegiao(REGIOES_DATA[slug].localPessoa ?? REGIOES_DATA[slug].local);
