import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Contact from './Pages/Contact'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import Header from './Components/Header'
import Footer from './Components/Footer'
import ProductSection from './Pages/ProductSection'
import TermsAndConditions from './Pages/TermsAndConditions'

export default function App() {
  return (
    <div>
      <Header/>
      <Routes>
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
        <Route path="/productsection" element={<ProductSection/>} />
        <Route path="/termsandconditions" element={<TermsAndConditions />} />




      </Routes>
      <Footer/>
    </div>
  )
}

