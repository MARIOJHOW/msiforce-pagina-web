import { Link } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import WhatsAppButton from '../../components/WhatsAppButton';
import SeloGoogle from '../CasaInteligente/SeloGoogle';
import { PRECO_MINIMO } from '../CasaInteligente/dados';
import { trackCTA } from '../../hooks/useAnalytics';
import {
  MSG_GERAL,
  MSG_FECHADURA_COMBO,
  MSG_REPAROS_ELETRICOS,
  MSG_ABERTURA_EMERGENCIAL,
} from '../../lib/gatilhos';
import './HomeSimples.css';

// Home pensada para quem tem pressa e pouca paciência com tela: três pedidos
// claros, texto grande e um botão de WhatsApp em cada um. Conteúdo para empresas
// e condomínios fica em /empresas (HomeEmpresas.jsx).
const TELEFONE_EXIBIDO = '(11) 91077-3865';
const TELEFONE_LINK = 'tel:+5511910773865';

const PEDIDOS = [
  {
    id: 'fechadura',
    icone: '🔐',
    titulo: 'Fechadura digital',
    texto: `Instalamos em porta de madeira, alumínio ou vidro. Mão de obra a partir de R$ ${PRECO_MINIMO}.`,
    mensagem: MSG_FECHADURA_COMBO,
    pagina: '/instalacao-fechadura-digital',
    detalhes: 'Ver detalhes da fechadura',
  },
  {
    id: 'eletricista',
    icone: '⚡',
    titulo: 'Eletricista 24 horas',
    texto: 'Disjuntor desarmando, tomada sem energia, curto-circuito ou falta de luz? A gente atende a qualquer hora.',
    mensagem: MSG_REPAROS_ELETRICOS,
    pagina: '/reparos-eletricos',
    detalhes: 'Ver detalhes do eletricista',
  },
  {
    id: 'trancado',
    icone: '🚪',
    titulo: 'Trancado para fora?',
    texto: 'Abertura de fechadura digital 24 horas: bateria que acabou, senha esquecida ou digital que não lê.',
    mensagem: MSG_ABERTURA_EMERGENCIAL,
    pagina: '/abertura-emergencial-fechadura-digital',
    detalhes: 'Ver como funciona a abertura',
  },
];

const PASSOS = [
  { n: '1', titulo: 'Você chama no WhatsApp', texto: 'Conte o que precisa e o seu bairro. Uma foto ajuda.' },
  { n: '2', titulo: 'O especialista responde', texto: 'Ele passa o valor e combina com você o melhor dia e horário.' },
  { n: '3', titulo: 'A gente faz o serviço', texto: 'Técnico certificado, com garantia na mão de obra: 6 meses em fechaduras e 90 dias nos outros serviços.' },
];

const PERGUNTAS = [
  {
    q: 'Quanto custa instalar uma fechadura digital?',
    a: `A mão de obra começa em R$ ${PRECO_MINIMO}. O valor final depende do tipo de porta. Mande uma foto da porta pelo WhatsApp que passamos o valor antes da visita.`,
  },
  {
    q: 'Vocês atendem à noite e no fim de semana?',
    a: 'Fechadura digital e serviços elétricos, sim: 24 horas, todos os dias. Os outros serviços, das 7h às 21h.',
  },
  {
    q: 'Preciso comprar a fechadura com vocês?',
    a: `Não. Se você já tem a fechadura, paga só a instalação, a partir de R$ ${PRECO_MINIMO}, e mantém a garantia do fabricante.`,
  },
  {
    q: 'Tem garantia? Emitem nota fiscal?',
    a: 'Sim aos dois. A mão de obra tem garantia de 6 meses em fechaduras e de 90 dias nos outros serviços. Os equipamentos seguem a garantia de cada fabricante. Emitimos nota fiscal do serviço.',
  },
  {
    q: 'Onde vocês atendem?',
    a: 'Na zona leste de São Paulo e em Guarulhos, saindo de Itaquera.',
  },
];

export default function Home() {
  useSEO({
    title: 'Fechadura Digital e Eletricista 24 Horas na Zona Leste e Guarulhos',
    description: `Instalação de fechadura digital a partir de R$ ${PRECO_MINIMO} e eletricista 24 horas na zona leste de São Paulo e em Guarulhos. Fale direto com o especialista pelo WhatsApp.`,
    canonical: 'https://msiforce.com.br/',
  });

  return (
    <div className="hs">
      <section className="hs-hero">
        <div className="hs-wrap">
          <h1 className="hs-h1">Fechadura digital e eletricista na zona leste e Guarulhos</h1>
          <p className="hs-lead">
            Fale direto com quem faz o serviço. Atendimento <strong>24 horas</strong> para fechadura e elétrica.
          </p>
          <div className="hs-acoes">
            <WhatsAppButton
              message={MSG_GERAL}
              className="hs-btn hs-btn--zap"
              onClick={() => trackCTA('home_simples_hero', 'whatsapp')}
            >
              Chamar no WhatsApp
            </WhatsAppButton>
            <a className="hs-btn hs-btn--tel" href={TELEFONE_LINK} onClick={() => trackCTA('home_simples_ligar', 'telefone')}>
              Ligar: {TELEFONE_EXIBIDO}
            </a>
          </div>
          <SeloGoogle />
        </div>
      </section>

      <section className="hs-secao" aria-labelledby="hs-precisa">
        <div className="hs-wrap">
          <h2 id="hs-precisa" className="hs-h2">Do que você precisa?</h2>
          <div className="hs-cards">
            {PEDIDOS.map((p) => (
              <article key={p.id} className="hs-card">
                <div className="hs-card-icone" aria-hidden="true">{p.icone}</div>
                <h3 className="hs-h3">{p.titulo}</h3>
                <p className="hs-texto">{p.texto}</p>
                <WhatsAppButton
                  message={p.mensagem}
                  className="hs-btn hs-btn--zap"
                  onClick={() => trackCTA(`home_simples_${p.id}`, 'whatsapp')}
                >
                  Chamar no WhatsApp
                </WhatsAppButton>
                <Link className="hs-link" to={p.pagina}>{p.detalhes} →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hs-secao hs-secao--clara" aria-labelledby="hs-como">
        <div className="hs-wrap">
          <h2 id="hs-como" className="hs-h2">Como funciona</h2>
          <ol className="hs-passos">
            {PASSOS.map((p) => (
              <li key={p.n} className="hs-passo">
                <span className="hs-passo-n" aria-hidden="true">{p.n}</span>
                <div>
                  <h3 className="hs-h3">{p.titulo}</h3>
                  <p className="hs-texto">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="hs-secao" aria-labelledby="hs-duvidas">
        <div className="hs-wrap hs-wrap--estreito">
          <h2 id="hs-duvidas" className="hs-h2">Dúvidas comuns</h2>
          {PERGUNTAS.map((p) => (
            <details key={p.q} className="hs-duvida">
              <summary>{p.q}</summary>
              <p className="hs-texto">{p.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="hs-final" aria-labelledby="hs-final">
        <div className="hs-wrap">
          <h2 id="hs-final" className="hs-h2">Pronto para resolver?</h2>
          <p className="hs-lead">É só chamar. A resposta vem pelo WhatsApp.</p>
          <WhatsAppButton
            message={MSG_GERAL}
            className="hs-btn hs-btn--zap hs-btn--grande"
            onClick={() => trackCTA('home_simples_final', 'whatsapp')}
          >
            Chamar no WhatsApp
          </WhatsAppButton>
          <p className="hs-empresas">
            Você é empresa ou condomínio? <Link to="/empresas">Veja as soluções para empresas</Link>.
          </p>
        </div>
      </section>
    </div>
  );
}
