import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Login from './components/Login';
import Dashboard from './pages/Dashboard';
import FarmList from './pages/FarmList';
import FarmForm from './components/FarmForm';
import FarmEditForm from './components/FarmEditForm';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Pastikan semua route ada di dalam tag <Routes> */}
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/farms" element={<FarmList />} />
            <Route path="/farms/new" element={<FarmForm />} />
            <Route path="/farms/edit/:id" element={<FarmEditForm />} />
            <Route path="/" element={<Login />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;