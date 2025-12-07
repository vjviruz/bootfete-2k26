import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './auth/AuthContext';
import ProtectedRoute from './auth/ProtectedRoute';
import Navbar from './components/Navbar';
import QuantumBackground from './components/QuantumBackground';
import IntroAnimation from './components/IntroAnimation';
import Home from './pages/Home';
import Events from './pages/Events';
import About from './pages/About';
import Admin from './pages/Admin';
import './styles/index.css';

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <AuthProvider>
      <Router>
        {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}
        <QuantumBackground />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

