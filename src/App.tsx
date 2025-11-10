import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { Counter } from './components/Counter';
import { ContactForm } from './components/ContactForm';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Counter />
      <ContactForm />
      <Gallery />
      <Footer />
    </div>
  );
}

export default App;
