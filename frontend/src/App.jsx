import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { capturarOrigemAds } from './lib/ads';
import { capturarRef, capturarClique } from './lib/campanha';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScriptRunner from './components/ScriptRunner';

// Pages
import Home from './pages/Home/Home';
import HomeEmpresas from './pages/Home/HomeEmpresas';
import Automacao from './pages/Automacao/Automacao';
import V2 from './pages/V2/V2';
import Blog from './pages/Blog/Blog';
import Faq from './pages/Faq/Faq';
import BlogPost from './pages/Blog/BlogPost';
import ServicoPage from './pages/Servicos/ServicoPage';
import PortaPage from './pages/Portas/PortaPage';
import CasaInteligente from './pages/CasaInteligente/CasaInteligente';
import InstalacaoFechaduraDigital from './pages/InstalacaoFechaduraDigital/InstalacaoFechaduraDigital';
import InstalacaoRegiao from './pages/InstalacaoRegiao/InstalacaoRegiao';
import QuantoCustaFechadura from './pages/QuantoCustaFechadura/QuantoCustaFechadura';
import FechaduraIntelbras from './pages/FechaduraIntelbras/FechaduraIntelbras';
import FechaduraAirbnb from './pages/FechaduraAirbnb/FechaduraAirbnb';
import AberturaEmergencial from './pages/AberturaEmergencial/AberturaEmergencial';
import ManutencaoFechadura from './pages/ManutencaoFechadura/ManutencaoFechadura';
import ReparosEletricos from './pages/ReparosEletricos/ReparosEletricos';
import CRM from './pages/Admin/CRM/CRM';

function V1Layout() {
  return (
    <>
      <a className="pular-conteudo" href="#conteudo">Pular para o conteúdo</a>
      <div className="progress" id="prog"></div>
      <ScriptRunner />
      <Navbar />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

function App() {
  // O clique do anúncio pode cair em qualquer rota, mas `iniciarAds()` só roda nas duas
  // landing pages pagas. Persistir aqui garante que a origem sobreviva à navegação
  // client-side, quando o `gclid` já saiu da URL.
  useEffect(() => { capturarOrigemAds(); capturarRef(); capturarClique(); }, []);

  return (
    // reducedMotion="user" faz o Framer Motion respeitar prefers-reduced-motion
    // do sistema em TODAS as rotas, inclusive as que ficam fora do V1Layout.
    <MotionConfig reducedMotion="user">
    <Router>
      <Routes>
        <Route element={<V1Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/empresas" element={<HomeEmpresas />} />
          <Route path="/automacao" element={<Automacao />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/instalacao-fechadura-digital" element={<InstalacaoFechaduraDigital />} />
          <Route path="/instalacao-fechadura-digital/:slug" element={<InstalacaoRegiao />} />
          <Route path="/quanto-custa-fechadura-digital" element={<QuantoCustaFechadura />} />
          <Route path="/fechadura-airbnb" element={<FechaduraAirbnb />} />
          <Route path="/abertura-emergencial-fechadura-digital" element={<AberturaEmergencial />} />
          <Route path="/manutencao-fechadura-digital" element={<ManutencaoFechadura />} />
          <Route path="/reparos-eletricos" element={<ReparosEletricos />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/servicos/:slug" element={<ServicoPage />} />
          {/* Paginas por tipo de porta (18/09/2026): buscas em que o cliente
              descreve a porta dele. Rota nova SO existe em producao depois de
              entrar no ROTAS do prerender.mjs. */}
          <Route path="/fechaduras/intelbras" element={<FechaduraIntelbras />} />
          <Route path="/fechaduras/:slug" element={<PortaPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        <Route path="/v2" element={<V2 />} />
        <Route path="/casa-inteligente" element={<CasaInteligente />} />
        <Route path="/admin/crm" element={<CRM />} />
      </Routes>
    </Router>
    </MotionConfig>
  );
}

export default App;
