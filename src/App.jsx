import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Product from './components/Product';
import Stats from './components/Stats';
import ProductList from './components/ProductList';
import Enquiry from './components/Enquiry';
import Blog from './components/Blog';
import Dealer from './components/Dealer';
import Contact from './components/Contact';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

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
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/enquire" element={<Enquiry />} />
          <Route path="/blog" element={<div className="pt-20"><Blog /></div>} />
          {/* jo page abhi nahi bana (jaise /about), wo Home par jayega */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
};

export default App;