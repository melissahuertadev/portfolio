import LegacyPortfolio from './components/legacy/LegacyPortfolio';
import NewPortfolio from './components/portfolio/NewPortfolio';

function App() {
  const isLegacyVersion = window.location.pathname.replace(/\/$/, '') === '/v2026';

  return isLegacyVersion ? <LegacyPortfolio /> : <NewPortfolio />;
}

export default App;
