// Conteúdo da página /manutencao-fechadura-digital. Sem JSX — só dados.
//
// Testes e cuidados (pilha alcalina, três bipes, bloqueio após 5 erros, pano seco,
// bateria 9 V) conferidos nos manuais da Intelbras FR 101 e MFR 7000 em 21/12/2026.
// Sem preço publicado: o dono ainda não definiu o valor de partida da manutenção.

export const DEFEITOS = [
  {
    icone: '☝️',
    titulo: 'A digital não lê',
    texto: 'Pode ser sensor sujo, cadastro ruim ou leitor com defeito. Testamos e recadastramos os dedos.',
  },
  {
    icone: '🚪',
    titulo: 'A porta não tranca ou precisa empurrar',
    texto: 'Costuma ser a porta que cedeu. Alinhamos o trinco com o batente até fechar firme.',
  },
  {
    icone: '🔋',
    titulo: 'A pilha acaba rápido',
    texto: 'Pilha inadequada ou trinco forçando no batente podem gastar mais carga. Procuramos a causa.',
  },
  {
    icone: '🔢',
    titulo: 'O teclado não responde',
    texto: 'Pode ser pilha, travamento ou peça com defeito. Reiniciamos e testamos cada função.',
  },
  {
    icone: '🔔',
    titulo: 'Ela apita ou bloqueia sozinha',
    texto: 'Em geral é aviso de pilha fraca, senha errada várias vezes ou alarme. Identificamos o aviso e corrigimos.',
  },
  {
    icone: '📱',
    titulo: 'O app parou de conectar',
    texto: 'Trocou o Wi-Fi ou o celular? Refazemos a conexão da fechadura com o aplicativo.',
  },
];

export const TESTES = [
  {
    titulo: 'Troque todas as pilhas juntas.',
    texto: 'Use alcalinas novas, da mesma marca. Não misture com pilha usada.',
  },
  {
    titulo: 'Teste com a porta aberta.',
    texto: 'Se ela tranca aberta e falha fechada, o problema deve ser o alinhamento da porta, não a fechadura.',
  },
  {
    titulo: 'Limpe o leitor e o teclado.',
    texto: 'Só pano de microfibra seco. Álcool e produto de limpeza podem danificar a fechadura.',
  },
  {
    titulo: 'Errou a senha várias vezes?',
    texto: 'Espere alguns minutos. Muitos modelos bloqueiam por um tempo depois de 5 erros seguidos.',
  },
];

export const PASSOS_MANUTENCAO = [
  'Você manda um vídeo do defeito, a marca e o bairro no WhatsApp',
  'Informamos o valor da visita antes de agendar',
  'O técnico avalia e só faz o conserto com a sua autorização',
];

// A página renderiza a lista e deriva dela o JSON-LD de FAQPage. `link` é um
// atalho mostrado depois da resposta e fica fora do schema.
export const FAQ_MANUTENCAO = [
  {
    p: 'Quanto custa consertar uma fechadura digital?',
    r: 'Depende do defeito, do modelo e do bairro. A visita para avaliar o defeito é cobrada, e você sabe o valor antes de agendar. Se precisar de peça, combinamos à parte e só trocamos com a sua autorização.',
  },
  {
    p: 'Vocês consertam fechadura de qualquer marca?',
    r: 'Trabalhamos com Intelbras, Papaiz, EZVIZ, EKAZA e Nova Digital. Se a sua é de outra marca, mande uma foto e o modelo no WhatsApp e confirmamos antes de sair.',
  },
  {
    p: 'Minha fechadura ainda está na garantia. O que eu faço?',
    r: 'Avise a gente antes. Se o defeito for do aparelho, o caminho é a assistência autorizada do fabricante, porque abrir a fechadura pode afetar a garantia. Alinhamento da porta, pilhas e cadastro podem ser resolvidos sem abrir o aparelho.',
  },
  {
    p: 'Vale a pena consertar ou é melhor trocar?',
    r: 'Alinhamento, pilha, cadastro e conexão quase sempre valem o conserto. Com placa ou leitor queimado, depende da peça e da idade do modelo. Se não compensar, dizemos isso e você decide.',
    link: { to: '/instalacao-fechadura-digital', texto: 'Veja como funciona a instalação de uma nova' },
  },
  {
    p: 'O serviço tem garantia?',
    r: 'Sim. A mão de obra tem garantia de 6 meses. Peça ou equipamento novo segue a garantia do fabricante.',
  },
];
