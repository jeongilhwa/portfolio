import { createRoot } from 'react-dom/client';
import PortfolioData from './PortfolioData.jsx';
import OrbitalApp from './orbital/OrbitalApp.jsx';

createRoot(document.getElementById('root')).render(
  <PortfolioData>
    {data => <OrbitalApp projects={data.orbitalProjects} core={data.orbitalCore} />}
  </PortfolioData>
);
