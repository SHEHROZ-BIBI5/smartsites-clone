 import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import TopBanner from './components/TopBanner';
import Navbar from './components/Navbar';
import Hero from './components/hero/Hero';
import ResultsSection from './components/ResultsSection';
import Footer from './components/PrimaryFooter';
import MarketingContact from './components/page/MarketingContact';
import TeamSucceed from './components/TeamSucceed';
import ServicesMarketing from './components/ServicesMarketing';
import OurClients from './components/OurClients';
import OurStory from './components/OurStory';
import GeneratedContentPage from './components/GeneratedContentPage';

import Services from "./components/page/Services";
import OurWork from "./components/page/OurWork";
import Company from "./components/page/Company";
import Contact from "./components/page/contact";

const HomePageLayout = () => {
  return (
    <>
      <Hero />
      <ResultsSection />
      <OurStory />
      <OurClients />
      <ServicesMarketing />
      <TeamSucceed />
      <MarketingContact />
    </>
  );
};

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <TopBanner />
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePageLayout />} />
        <Route path="/Generated-content" element={<GeneratedContentPage />} />
        <Route path="/services" element={<Services />} />
        <Route path="/ourwork" element={<OurWork />} />
        <Route path="/company" element={<Company />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
