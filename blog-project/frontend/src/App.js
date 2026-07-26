import { Routes, Route } from 'react-router-dom';

import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Stories from './pages/Stories';
import FullStory from './pages/FullStory';
import About from './pages/About';
import Contact from './pages/Contact';
import Read from './pages/Read';
import Admin from './pages/Admin';
import PrivateRoute, { AdminRoute } from './components/PrivateRoute';

function App() {
  return (
    <Routes>
      {/* Landing Page */}
      <Route path="/" element={<LandingPage />} />

      {/* Authentication */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main Pages (require login) */}
      <Route path="/home" element={<PrivateRoute><Home /></PrivateRoute>} />
      <Route path="/stories" element={<PrivateRoute><Stories /></PrivateRoute>} />
      <Route path="/stories/:id" element={<PrivateRoute><FullStory /></PrivateRoute>} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/read/:id" element={<PrivateRoute><Read /></PrivateRoute>} />

      {/* Admin only */}
      <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
    </Routes>
  );
}

export default App;