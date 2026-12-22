import { Link } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import useJsonLd from '../../hooks/useJsonLd';
import useRevelar from '../../hooks/useRevelar';
import WhatsAppButton from '../../components/WhatsAppButton';
import BarraWhatsApp from '../../components/BarraWhatsApp';
import PassosTimeline from '../../components/PassosTimeline';
import { MSG_FECHADURA_MANUTENCAO } from '../../lib/gatilhos';
import { BAIRROS_ZL } from '../../data/bairros';
import { DEFEITOS, FAQ_MANUTENCAO, PASSOS_MANUTENCAO, TESTES } from '../../data/manutencao';
import SeloGoogle from '../CasaInteligente/SeloGoogle';
// Reaproveita o visual das outras páginas de fechadura (classes ifd-* e itb-*).
import '../InstalacaoFechaduraDigital/InstalacaoFechaduraDigital.css';
import '../FechaduraIntelbras/FechaduraIntelbras.css';
import './ManutencaoFechadura.css';

// Página criada em 21/12/2026 para "conserto" e "manutenção de fechadura digital".
// O conteúdo fica em data/manutencao.js. Quem está trancado fora vai para a
// /abertura-emergencial-fechadura-digital: as duas não disputam a mesma busca.

const BASE = 'https://msiforce.com.br';
const URL_PAGINA = `${BASE}/manutencao-fechadura-digital`;
const TITULO = 'Conserto e Manutenção de Fechadura Digital';
const DESCRICAO =
  'Conserto de fechadura digital na Zona Leste de SP e em Guarulhos: digital que não lê, porta que não tranca, pilha que acaba rápido. Mande um vídeo do defeito no WhatsApp.';

const AREA_ATENDIDA = [
  { '@type': 'AdministrativeArea', name: 'Zona Leste de São Paulo' },
  { '@type': 'City', name: 'Guarulhos' },
  { '@type': 'City', name: 'São Paulo' },
];

const SCHEMAS = [
  {
    key: 'servico-manutencao',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Conserto e manutenção de fechadura digital',
      description: DESCRICAO,
      url: URL_PAGINA,
      image: `${BASE}/antes-depois-embutir-depois.webp`,
      serviceType: 'Manutenção de fechadura digital',
      areaServed: AREA_ATENDIDA,
      provider: {
        '@type': 'LocalBusiness',
        '@id': `${BASE}/#empresa`,
        name: 'MSIFORCE',
        url: BASE,
        telephone: '+55-11-91077-3865',
        areaServed: AREA_ATENDIDA,
      },
    },
  },
  {
    key: 'breadcrumb-manutencao',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: TITULO, item: URL_PAGINA },
      ],
    },
  },
  {
    key: 'faq-manutencao',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_MANUTENCAO.map(({ p, r }) => ({
        '@type': 'Question',
        name: p,
        acceptedAnswer: { '@type': 'Answer', text: r },
      })),
    },
  },
];

export default function ManutencaoFechadura() {
  useSEO({ title: TITULO, description: DESCRICAO, canonical: URL_PAGINA });
  useJsonLd(SCHEMAS);
  useRevelar();

  return (
    <div className="ifd-page itb-page">
      <section className="ifd-hero">
        <div className="ifd-hero-grid">
          <div>
            <p className="ifd-eyebrow">Zona Leste · Guarulhos</p>
            <h1 className="ifd-titulo">
              Conserto e manutenção <span>de fechadura digital</span>
            </h1>
            <p className="ifd-sub">
              A digital não lê, a porta não tranca ou a pilha acaba rápido? Mande um
              vídeo do defeito e a marca da fechadura no WhatsApp.
            </p>

            <WhatsAppButton message={MSG_FECHADURA_MANUTENCAO} className="ifd-btn ifd-btn--grande">
              🔧 Mandar o defeito no WhatsApp
            </WhatsAppButton>
            <p className="ifd-micro">Você sabe o valor da visita antes de agendar</p>

            <div className="ifd-prova">
              <SeloGoogle compacto />
              <p className="ifd-prova-garantia"><strong>6 meses de garantia</strong> na mão de obra</p>
            </div>
            <p className="mnt-trancado">
              Está trancado para fora agora?{' '}
              <Link to="/abertura-emergencial-fechadura-digital">Chame a abertura emergencial</Link>.
            </p>
          </div>

          <figure className="ifd-hero-figura">
            <img
              src="/antes-depois-embutir-depois.webp"
              alt="Fechadura digital preta de embutir em porta branca, vista de lado, com as maletas de ferramentas da MSIFORCE ao fundo"
              className="ifd-hero-img"
              width="600"
              height="800"
              loading="eager"
            />
          </figure>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>O que está acontecendo com a sua fechadura?</h2>
          <ul className="ifd-razoes">
            {DEFEITOS.map((d) => (
              <li key={d.titulo}>
                <span className="ifd-razao-icone" aria-hidden="true">{d.icone}</span>
                <div>
                  <strong>{d.titulo}</strong>
                  <p>{d.texto}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Teste isto antes de chamar</h2>
          <p className="ifd-lead">Às vezes você resolve sozinho, sem pagar visita.</p>
          <ul className="itb-lista mnt-testes">
            {TESTES.map((t) => (
              <li key={t.titulo}><strong>{t.titulo}</strong> {t.texto}</li>
            ))}
          </ul>
          <p className="ifd-nota">
            Não abra a fechadura nem restaure a configuração de fábrica por conta
            própria: a restauração apaga as senhas e digitais cadastradas.
          </p>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Como funciona</h2>
          <PassosTimeline passos={PASSOS_MANUTENCAO} />
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Dúvidas sobre conserto</h2>
          <div className="ifd-faq">
            {FAQ_MANUTENCAO.map((item, i) => (
              <details className="ifd-faq-item itb-faq-item" key={item.p} open={i === 0}>
                <summary className="ifd-faq-q">{item.p}</summary>
                <div className="ifd-faq-a">
                  {item.r}
                  {item.link && <> <Link to={item.link.to}>{item.link.texto}</Link>.</>}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Atendemos a Zona Leste e Guarulhos</h2>
          <p className="ifd-lead">
            Saímos de Itaquera. Atendemos também o resto da capital, com deslocamento combinado.
          </p>
          <ul className="ifd-chips">
            {[...BAIRROS_ZL, 'Guarulhos'].map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ifd-fechamento">
        <h2>Sua fechadura está falhando?</h2>
        <p>Resolva antes que ela deixe você do lado de fora.</p>
        <WhatsAppButton message={MSG_FECHADURA_MANUTENCAO} className="ifd-btn ifd-btn--grande">
          Pedir conserto no WhatsApp
        </WhatsAppButton>
        <p className="ifd-portas">
          Veja também: <Link to="/instalacao-fechadura-digital">instalação de fechadura digital</Link>
          {' · '}
          <Link to="/abertura-emergencial-fechadura-digital">abertura emergencial</Link>
        </p>
      </section>

      <BarraWhatsApp message={MSG_FECHADURA_MANUTENCAO}>🔧 Mandar o defeito</BarraWhatsApp>
    </div>
  );
}
