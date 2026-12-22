import { Link } from 'react-router-dom';
import useSEO from '../../hooks/useSEO';
import useJsonLd from '../../hooks/useJsonLd';
import useRevelar from '../../hooks/useRevelar';
import WhatsAppButton from '../../components/WhatsAppButton';
import BarraWhatsApp from '../../components/BarraWhatsApp';
import { MSG_FECHADURA_INTELBRAS, MSG_FECHADURA_INTELBRAS_PRECO } from '../../lib/gatilhos';
import { BAIRROS_ZL } from '../../data/bairros';
import { ETAPAS_INTELBRAS, FAQ_INTELBRAS, MODELOS_INTELBRAS } from '../../data/intelbras';
import { PRECO_MINIMO } from '../CasaInteligente/dados';
import SeloGoogle from '../CasaInteligente/SeloGoogle';
// Reaproveita o visual da /instalacao-fechadura-digital (mesmas classes ifd-*).
import '../InstalacaoFechaduraDigital/InstalacaoFechaduraDigital.css';
import './FechaduraIntelbras.css';

// Página criada em 21/12/2026 para a busca "fechadura digital Intelbras". O
// conteúdo fica em data/intelbras.js. Os botões usam WhatsAppButton, que já
// dispara a conversão do Google Ads: não troque por <a> solto.

const BASE = 'https://msiforce.com.br';
const URL_PAGINA = `${BASE}/fechaduras/intelbras`;
const TITULO = 'Fechadura Digital Intelbras com Instalação';
const DESCRICAO = `Fechadura digital Intelbras com instalação a partir de R$ ${PRECO_MINIMO} na Zona Leste de SP e em Guarulhos. Representante autorizado. Mande a foto da porta e receba o orçamento.`;

const AREA_ATENDIDA = [
  { '@type': 'AdministrativeArea', name: 'Zona Leste de São Paulo' },
  { '@type': 'City', name: 'Guarulhos' },
  { '@type': 'City', name: 'São Paulo' },
];

const SCHEMAS = [
  {
    key: 'servico-intelbras',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Instalação de fechadura digital Intelbras',
      description: DESCRICAO,
      url: URL_PAGINA,
      image: `${BASE}/intelbras/mfr-2020-sobrepor.webp`,
      serviceType: 'Instalação de fechadura digital',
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
    key: 'breadcrumb-intelbras',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: 'Instalação de fechadura digital', item: `${BASE}/instalacao-fechadura-digital` },
        { '@type': 'ListItem', position: 3, name: TITULO, item: URL_PAGINA },
      ],
    },
  },
  {
    key: 'faq-intelbras',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ_INTELBRAS.map(({ p, r }) => ({
        '@type': 'Question',
        name: p,
        acceptedAnswer: { '@type': 'Answer', text: r },
      })),
    },
  },
];

export default function FechaduraIntelbras() {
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
              Fechadura digital Intelbras <span>com instalação</span>
            </h1>
            <p className="ifd-sub">
              A gente ajuda a escolher o modelo certo para a sua porta, instala e
              entrega com senhas e digitais já cadastradas.
            </p>

            <div className="ifd-precos">
              <div>
                <small>Instalação</small>
                <strong>R$ {PRECO_MINIMO}</strong>
                <small>a partir de, com a fechadura à parte</small>
              </div>
            </div>

            <WhatsAppButton message={MSG_FECHADURA_INTELBRAS} className="ifd-btn ifd-btn--grande">
              📷 Mandar foto da porta no WhatsApp
            </WhatsAppButton>
            <p className="ifd-micro">Orçamento grátis, com resposta no mesmo dia</p>

            <div className="ifd-prova">
              <SeloGoogle compacto />
              <p className="ifd-prova-garantia">Até <strong>3 anos de garantia</strong>, conforme o modelo</p>
            </div>
            <div className="itb-representante">
              <img src="/marcas/marca-intelbras.webp" alt="Intelbras" width="88" height="88" />
              <span>Representante autorizado Intelbras</span>
            </div>
          </div>

          <figure className="ifd-hero-figura">
            <img
              src="/intelbras/mfr-2020-sobrepor.webp"
              alt="Fechadura digital Intelbras MFR 2020 de sobrepor instalada em porta branca, acima da maçaneta"
              className="ifd-hero-img"
              width="800"
              height="800"
              loading="eager"
            />
          </figure>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Sobrepor ou embutir: o que muda na sua porta</h2>
          <div className="itb-tipos">
            <div>
              <img
                src="/intelbras/sobrepor-pivotante.webp"
                alt="Fechadura digital Intelbras de sobrepor em porta pivotante de madeira com puxador"
                width="800" height="600" loading="lazy" decoding="async"
              />
              <h3>De sobrepor</h3>
              <p>
                Fica por cima da porta e pode conviver com a fechadura que você já tem.
                Costuma levar menos de 1 hora em porta de madeira comum. Boa escolha
                para <Link to="/fechaduras/porta-de-apartamento">apartamento</Link> e
                para quem quer mexer pouco na porta.
              </p>
            </div>
            <div>
              <img
                src="/intelbras/mfr-7001-lado-interno.webp"
                alt="Lado interno da fechadura Intelbras MFR 7001 V de embutir em porta com puxador"
                width="800" height="600" loading="lazy" decoding="async"
              />
              <h3>De embutir</h3>
              <p>
                A máquina vai dentro da porta e o acabamento fica mais discreto. Exige
                fresagem e leva de 2 a 3 horas. Existe com maçaneta, para porta comum, e
                sem maçaneta, para <Link to="/fechaduras/porta-pivotante">porta pivotante</Link> com puxador.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Modelos Intelbras que instalamos</h2>
          <table className="itb-tabela">
            <thead>
              <tr>
                <th scope="col">Modelo</th>
                <th scope="col">Tipo</th>
                <th scope="col">Como abre</th>
                <th scope="col">Espessura da porta</th>
              </tr>
            </thead>
            <tbody>
              {MODELOS_INTELBRAS.map((m) => (
                <tr key={m.nome}>
                  <th scope="row">{m.nome}</th>
                  <td data-rotulo="Tipo">{m.tipo}</td>
                  <td data-rotulo="Como abre">{m.abre}</td>
                  <td data-rotulo="Espessura da porta">{m.porta}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="ifd-nota">
            *Para abrir pelo app, este modelo precisa do hub de automação Intelbras MCA, vendido à
            parte. Dados do fabricante. Consulte a disponibilidade e outros modelos.
          </p>
          <WhatsAppButton message={MSG_FECHADURA_INTELBRAS_PRECO} className="ifd-btn itb-btn-modelo">
            Perguntar o preço de um modelo
          </WhatsAppButton>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Você sabe o valor antes de começar</h2>
          <ul className="itb-lista">
            <li>A instalação a partir de R$ {PRECO_MINIMO} vale para modelo de sobrepor em porta de madeira comum.</li>
            <li>Embutir, porta blindada e vidro temperado custam mais, porque pedem mais tempo e ferramenta específica.</li>
            <li>O valor da fechadura é separado e depende do modelo.</li>
            <li>Já comprou a sua Intelbras? Instalamos e você paga só a mão de obra.</li>
            <li>Parcelamos em até 12x no cartão, com taxa da operadora.</li>
          </ul>
          <p className="ifd-portas">
            <Link to="/quanto-custa-fechadura-digital">Veja o que muda o preço da instalação</Link>
          </p>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Como fazemos a instalação</h2>
          <ol className="itb-etapas">
            {ETAPAS_INTELBRAS.map((e) => (
              <li key={e.titulo}>
                <img src={e.img} alt={e.alt} width={e.w} height={e.h} loading="lazy" decoding="async" />
                <h3>{e.titulo}</h3>
                <p>{e.texto}</p>
              </li>
            ))}
          </ol>
          <p className="ifd-nota">Fotos de instalações feitas pela MSIFORCE.</p>
        </div>
      </section>

      <section className="ifd-secao">
        <div className="ifd-conteudo">
          <h2>Dúvidas sobre fechadura Intelbras</h2>
          <div className="ifd-faq">
            {FAQ_INTELBRAS.map((item, i) => (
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
            Atendemos também o resto da capital, com deslocamento combinado.
          </p>
          <ul className="ifd-chips">
            {[...BAIRROS_ZL, 'Guarulhos'].map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ifd-fechamento">
        <h2>Quer uma Intelbras na sua porta?</h2>
        <p>Mande a foto da porta e receba o orçamento no mesmo dia.</p>
        <WhatsAppButton message={MSG_FECHADURA_INTELBRAS} className="ifd-btn ifd-btn--grande">
          Pedir orçamento no WhatsApp
        </WhatsAppButton>
        <p className="ifd-portas">
          Veja também: <Link to="/instalacao-fechadura-digital">instalação de fechadura digital</Link>
          {' · '}
          <Link to="/manutencao-fechadura-digital">conserto e manutenção</Link>
          {' · '}
          <Link to="/abertura-emergencial-fechadura-digital">abertura emergencial</Link>
        </p>
        <p className="ifd-nota">Intelbras é marca registrada de sua titular.</p>
      </section>

      <BarraWhatsApp message={MSG_FECHADURA_INTELBRAS}>📷 Mandar foto da porta</BarraWhatsApp>
    </div>
  );
}
