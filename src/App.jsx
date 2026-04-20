import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Offers from './components/Offers';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <Navbar />
        <CartDrawer />
        <main>
          <Hero />
          <Menu />
          <About />
          <Offers />
          <Reviews />
          <Contact />
        </main>
        <Footer />
      </div>
    </CartProvider>
  );
}
