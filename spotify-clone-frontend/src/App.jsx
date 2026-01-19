import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import GreetingSection from './components/GreetingSection';
import RecentlyPlayedSection from './components/RecentlyPlayedSection';
import NowPlayingBar from './components/NowPlayingBar';
import SongDetailPage from './components/SongDetailPage'; // We will create this component next

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Sidebar */}
        <div className="sidebar">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="main-content">
          {/* Header */}
          <div className="header">
            <Header />
          </div>
          {/* Page Content */}
          <div className="page-content">
            <Routes>
              <Route path="/" element={
                <>
                  <GreetingSection />
                  <RecentlyPlayedSection />
                </>
              } />
              <Route path="/song/:id" element={<SongDetailPage />} />
              {/* Add other routes here if needed */}
            </Routes>
          </div>
        </div>

        {/* Now Playing Bar */}
        {/* <div className="now-playing-bar">
          <NowPlayingBar />
        </div> */}
      </div>
    </Router>
  )
}

export default App
