import { Link, Navigate, useParams } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import useJsonLd from '../../hooks/useJsonLd';
import useRevelar from '../../hooks/useRevelar';
import WhatsAppButton from '../../components/WhatsAppButton';
import BarraWhatsApp from '../../components/BarraWhatsApp';
import { REGIOES, REGIOES_DATA, msgDaRegiao, rotaRegiao } from '../../data/regioes';
import { PRECO_MINIMO } from '../CasaInteligente/dados';
import SeloGoogle from '../CasaInteligente/SeloGoogle';
// Reaproveita o visual das outras páginas de fechadura (classes ifd-* e itb-*).
import '../InstalacaoFechaduraDigital/InstalacaoFechaduraDigital.css';
import '../FechaduraIntelbras/FechaduraIntelbras.css';
import './InstalacaoRegiao.css';

// O conteúdo de cada região fica em data/regioes.js. Leia o aviso de lá antes de
// criar outra: página que só troca o nome do bairro prejudica o site no Google.

const BASE = 'https://msiforce.com.br';

const montarSchemas = (regiao, titulo, descricao, url) => [
  {
    key: 'servico-regiao',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: titulo,
      description: descricao,
      url,
      image: `${BASE}${regiao.foto.src}`,
      serviceType: 'Instalação de fechadura digital',
      areaServed: regiao.area,
      provider: {
        '@type': 'LocalBusiness',
        '@id': `${BASE}/#empresa`,
        name: 'MSIFORCE',
        url: BASE,
        telephone: '+55-11-91077-3865',
      },
    },
  },
  {
    key: 'breadcrumb-regiao',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: 'Instalação de fechadura digital', item: `${BASE}/instalacao-fechadura-digital` },
        { '@type': 'ListItem', position: 3, name: regiao.nome, item: url },
      ],
    },
  },
  {
    key: 'faq-regiao',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: regiao.faq.map(({ p, r }) => ({
        '@type': 'Question',
        name: p,
        acceptedAnswer: { '@type': 'Answer', text: r },
      })),
    },
  },
];

export default function InstalacaoRegiao() {
  const { slug } = useParams();
  if (!Object.hasOwn(REGIOES_DATA, slug)) return <Navigate to="/instalacao-fechadura-digital" replace />;
  // key={slug}: remonta ao trocar de região, para o JSON-LD acompanhar a página.
  return <PaginaRegiao key={slug} regiao={REGIOES_DATA[slug]} />;
}

function PaginaRegiao({ regiao }) {
  const titulo = regiao.titulo ?? `Instalação de Fechadura Digital ${regiao.local}`;
  const descricao = regiao.descricao(PRECO_MINIMO);
  const url = `${BASE}${rotaRegiao(regiao.slug)}`;
  const mensagem = msgDaRegiao(regiao.slug);

  useSEO({ title: titulo, description: descricao, canonical: url });
  useJsonLd(montarSchemas(regiao, titulo, descricao, url));
  useRevelar();

  return (
    <div className="ifd-page itb-page">
      <section className="ifd-hero">
        <div className="ifd-hero-grid">
          <div>
            <p className="ifd-eyebrow">{regiao.chapeu ?? regiao.nome}</p>
            <h1 className="ifd-titulo">
              Instalação de fechadura digital <span>{regiao.local}</span>
            </h1>
            <p className="ifd-sub">{regiao.sub}</p>

            <div className="ifd-precos">
              <div>
                <small>Instalação</small>
                <strong>R$ {PRECO_MINIMO}</strong>
                <small>a partir de, com a fechadura à parte</small>
              </div>
            </div>

            <WhatsAppButton message={mensagem} className="ifd-btn ifd-btn--grande">
              📷 Mandar foto da porta no WhatsApp
            </WhatsAppButton>
            <p className="ifd-micro">Orçamento grátis, com resposta no mesmo dia</p>

            <div className="ifd-prova">
              <SeloGoogle compacto />
            </div>
            {regiao.urgencia && (
              <p className="reg-urgencia">
                Está trancado para fora agora?{' '}
                <Link to="/abertura-emergencial-fechadura-digital">Chame a abertura emergencial</Link>.
              </p>
            )}
          </div>

          <figure className="ifd-hero-figura">
            <img
              src={regiao.foto.src}
              alt={regiao.foto.alt}
              className="ifd-hero-img"
              width={regiao.foto.w}
              height={regiao.foto.h}
              loading="eager"
            />
          </figure>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>{regiao.guia.titulo}</h2>
          {regiao.guia.intro && <p className="ifd-lead">{regiao.guia.intro}</p>}
          <ul className="reg-guia">
            {regiao.guia.itens.map((item) => (
              <li key={item.titulo}>
                <h3>{item.titulo}</h3>
                <p>{item.texto}</p>
              </li>
            ))}
          </ul>
          <p className="ifd-portas">
            <Link to={regiao.guia.link.to}>{regiao.guia.link.texto}</Link>
          </p>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>{regiao.servicosTitulo}</h2>
          <ul className="reg-servicos">
            {regiao.servicos.map((s) => (
              <li key={s.onde}>
                <h3>{s.onde}</h3>
                <p className="reg-quando">{s.quando}</p>
                <p>{s.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Quanto custa</h2>
          <p className="ifd-lead">
            A partir de R$ {PRECO_MINIMO} para modelo de sobrepor em porta de madeira comum.
            Embutir, porta blindada e vidro custam mais. Você recebe o valor antes da visita.
          </p>
          <p className="ifd-portas">
            <Link to="/quanto-custa-fechadura-digital">Veja o que muda o preço da instalação</Link>
          </p>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Dúvidas de quem está {regiao.localPessoa ?? regiao.local}</h2>
          <div className="ifd-faq">
            {regiao.faq.map((item, i) => (
              <details className="ifd-faq-item itb-faq-item" key={item.p} open={i === 0}>
                <summary className="ifd-faq-q">{item.p}</summary>
                <div className="ifd-faq-a">
                  {item.r}
                  {item.link && <> <Link to={item.link.to}>{item.link.texto}</Link>.</>}
                </div>
              </details>
            ))}
          </div>
          {regiao.bairros && (
            <ul className="ifd-chips" aria-label={`Bairros atendidos em ${regiao.nome}`}>
              {regiao.bairros.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
        </div>
      </section>

      <section className="ifd-fechamento">
        <h2>{regiao.chamada}</h2>
        <p>Mande a foto da porta e receba o orçamento no mesmo dia.</p>
        <WhatsAppButton message={mensagem} className="ifd-btn ifd-btn--grande">
          Pedir orçamento no WhatsApp
        </WhatsAppButton>
        <p className="ifd-portas">
          Também atendemos:{' '}
          {REGIOES.filter((r) => r.slug !== regiao.slug).map((r) => (
            <span key={r.slug}>
              <Link to={rotaRegiao(r.slug)}>{r.nome}</Link>
              {' · '}
            </span>
          ))}
          <Link to="/instalacao-fechadura-digital">toda a Zona Leste</Link>
        </p>
      </section>

      <BarraWhatsApp message={mensagem}>📷 Mandar foto da porta</BarraWhatsApp>
    </div>
  );
}
