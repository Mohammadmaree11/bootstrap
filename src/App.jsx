import About from "./about/About"
import Contact from "./contact/Contact"
import Footer from "./footer/Footer"
import FooterTop from "./footerTop/FooterTop"

import Header from "./header/Header"
import Navbar from "./navbar/Navbar"
import Portfolio from "./portfolio/Portfolio"

function App() {
  return <>
  <Navbar />
  <Header />
  <Portfolio />
  <About />
  <Contact />
  <FooterTop />
  <Footer />
  </>
}

export default App