import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import CaseStudies from './pages/CaseStudies';
import Pricing from './pages/Pricing';
import Team from './pages/Team';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import ClientPortal from './pages/ClientPortal';
import ConnectWallet from './pages/ConnectWallet';
import CaseStudyDetail from './pages/CaseStudyDetail';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/casestudies" element={<CaseStudies />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/portal" element={<ClientPortal />} />
          <Route path="/connect-wallet" element={<ConnectWallet />} />
          <Route path="/casestudies/nebula-fi" element={<CaseStudyDetail />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;