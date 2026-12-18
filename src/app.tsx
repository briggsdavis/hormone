import About from "./components/about.tsx"
import Contact from "./components/contact.tsx"
import Faq from "./components/faq.tsx"
import Footer from "./components/footer.tsx"
import Guides from "./components/guides.tsx"
import Hero from "./components/hero.tsx"
import Nav from "./components/nav.tsx"
import Pricing from "./components/pricing.tsx"
import Process from "./components/process.tsx"
import Services from "./components/services.tsx"

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
        <Guides />
        <Process />
        <Pricing />
        <Contact />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
