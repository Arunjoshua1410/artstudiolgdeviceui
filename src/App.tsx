
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import { Home } from './components/Home';
import AboutSection from './components/AboutSection';
import { OfferSection } from './components/OfferSection';

import { BlogSection } from './ui/BlogSection';
import { Contact } from './ui/Contact';
function App() {


  return (
    <>

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/offer" element={<OfferSection />} />
          <Route path='/blog' element={<BlogSection />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
