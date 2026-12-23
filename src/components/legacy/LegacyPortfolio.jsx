import { useThemeStore } from '../../store/themeStore';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Projects from '../sections/Projects';
import TechStack from '../sections/TechStack';
import Contact from '../sections/Contact';
import Footer from '../sections/Footer';
import DarkModeToggle from '../buttons/DarkModeToggle';

function LegacyPortfolio() {
  const { darkMode } = useThemeStore();

  return (
    <div className={darkMode ? 'dark legacy-portfolio' : 'legacy-portfolio'}>
      <div className="scroll-smooth font-sans transition-colors duration-500 bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
        <Hero darkMode={darkMode} />
        <About darkMode={darkMode} />
        <Projects darkMode={darkMode} />
        <TechStack darkMode={darkMode} />
        <section className="min-h-screen flex flex-col scroll-snap-align-start" id="contact-me">
          <Contact darkMode={darkMode} />
          <Footer darkMode={darkMode} />
        </section>
        <a className="legacy-back-link" href="/" aria-label="Go to the current portfolio">
          Current version
        </a>
        <div className="fixed bottom-4 right-4 z-50">
          <DarkModeToggle />
        </div>
      </div>
    </div>
  );
}

export default LegacyPortfolio;
