import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Gallery from './components/Gallery';
import Product from './components/Product';
import Stats from './components/Stats';
import ProductList from './components/ProductList';
import Enquiry from './components/Enquiry';
import Blog from './components/Homeblog';
import Blogpage from './components/Blogpage';
import LfpVsNmcBlog from './components/Blog/Lfpnmc';
import Dealer from './components/Dealer';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const SITE = 'https://omnipower.in';

// Title and description for each page
const SEO = {
  '/': [
    'Omnipower | Lithium Batteries in India',
    'Explore Omnipower lithium batteries. View our products, find a dealer and send us your enquiry.',
  ],
  '/about': [
    'About Us | Omnipower',
    'Learn about Omnipower, our company and our work in lithium battery solutions.',
  ],
  '/products': [
    'Lithium Battery Products | Omnipower',
    'Browse the Omnipower range of lithium battery products and find the right one for your needs.',
  ],
  '/gallery': [
    'Gallery | Omnipower',
    'See photos of Omnipower’s people, products and milestones.',
  ],
  '/enquire': [
    'Product Enquiry | Omnipower',
    'Send an enquiry to Omnipower about our lithium batteries and related products.',
  ],
  '/blog': [
    'Battery Blog and Guides | Omnipower',
    'Read articles and guides about lithium batteries, their use and care.',
  ],
  '/blog/lfp-vs-nmc': [
    'LFP vs NMC Battery: Key Differences | Omnipower',
    'Compare LFP and NMC lithium batteries on safety, lifespan, energy density and cost.',
  ],
};

// Updates title, description and canonical URL on every page change
const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const key = SEO[path] ? path : '/';
    const [title, description] = SEO[key];

    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;

    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = SITE + key;
  }, [pathname]);

  return null;
};

const HomePage = () => (
  <>
    <Home />
    <Product />
    <Stats />
    <Blog />
    <Dealer />
    <Contact />
    <Testimonials />
  </>
);

const App = () => {
  return (
    <BrowserRouter>
      <SeoManager />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<div className="pt-[72px] lg:pt-[84px]"><About /></div>} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/enquire" element={<Enquiry />} />
          <Route path="/Homeblog" element={<div className="pt-20"><Blog /></div>} />
          <Route path="/blog" element={<Blogpage />} />
          <Route path="/blog/lfp-vs-nmc" element={<LfpVsNmcBlog />} />
          {/* Unknown URLs redirect to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default App;