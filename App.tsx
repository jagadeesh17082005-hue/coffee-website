import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import About from './components/About';
import Locations from './components/Locations';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import Login from './components/Login';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Menu />
      <About />
      <Locations />
      <Newsletter />
      <Footer />
      <Login />
    </div>
  );
}

export default App;