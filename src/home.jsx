import { createRoot } from 'react-dom/client';
import PortfolioData from './PortfolioData.jsx';
import ProfilePage from './profile/ProfilePage.jsx';

createRoot(document.getElementById('root')).render(
  <PortfolioData>{data => <ProfilePage data={data} />}</PortfolioData>
);
