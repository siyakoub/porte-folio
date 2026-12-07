import './App.css'
import Header from "./components/header/Header.tsx";
import Home from "./components/home/Home.tsx";
import About from "./components/about/About.tsx";
import Experience from "./components/experience/Experience.tsx";
import Service from "./components/service/Service.tsx";
import Portefolio from "./components/portefolio/Portefolio.tsx";
import Contact from "./components/contact/Contact.tsx";
import Footer from "./components/footer/Footer.tsx";

function App() {
  return (
    <>
      <Header/>
      <main>
        <Home/>
        <About/>
        <Experience/>
        <Service/>
        <Portefolio/>
        <Contact/>
      </main>
      <Footer/>
    </>
  )
}

export default App
