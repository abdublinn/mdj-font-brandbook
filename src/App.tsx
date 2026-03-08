import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import FontsList from './pages/FontsList';
import CommissionerPage from './components/fonts/CommissionerPage';
import GolosPage from './components/fonts/GolosPage';
import ManropePage from './components/fonts/ManropePage';
import WixPage from './components/fonts/WixPage';
import OtherFonts from './components/fonts/OtherFonts';
import { SystemsList, SystemAPage, SystemBPage } from './pages/Systems';
import { ChannelsList, WebsitePage, VKPage, SubtitlesPage, InfographicsPage } from './pages/Channels';
import Forbidden from './pages/Forbidden';
import Guide from './pages/Guide';

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen flex flex-col">
        <Navigation />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Fonts */}
            <Route path="/fonts" element={<FontsList />} />
            <Route path="/fonts/commissioner" element={<CommissionerPage />} />
            <Route path="/fonts/golos" element={<GolosPage />} />
            <Route path="/fonts/manrope" element={<ManropePage />} />
            <Route path="/fonts/wix" element={<WixPage />} />
            <Route path="/fonts/:id" element={<OtherFonts />} />
            
            {/* Systems */}
            <Route path="/systems" element={<SystemsList />} />
            <Route path="/systems/a" element={<SystemAPage />} />
            <Route path="/systems/b" element={<SystemBPage />} />
            
            {/* Channels */}
            <Route path="/channels" element={<ChannelsList />} />
            <Route path="/channels/website" element={<WebsitePage />} />
            <Route path="/channels/vk" element={<VKPage />} />
            <Route path="/channels/subtitles" element={<SubtitlesPage />} />
            <Route path="/channels/infographics" element={<InfographicsPage />} />
            
            {/* Other */}
            <Route path="/forbidden" element={<Forbidden />} />
            <Route path="/guide" element={<Guide />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
