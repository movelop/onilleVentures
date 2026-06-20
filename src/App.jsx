import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Properties from './components/Properties.jsx';
import Director from './components/Director.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Properties />
        <Director />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
