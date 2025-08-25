import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';

const Dashboard: React.FC = () => {
  const { user } = useAuth(); // <- Ambil data user
  const navigate = useNavigate();

  const handleLogout = async () => { // <- Ganti jadi async
    await supabase.auth.signOut(); // <- Ini yang beneran logout
    navigate('/login');
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null; // atau bisa return <div>Loading...</div>
  }

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        padding: '2rem'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid #eee'
        }}>
          <div>
            <h1 style={{ color: '#333', margin: 0 }}>AgriTrack Dashboard</h1>
            <p style={{ color: '#666', margin: '0.5rem 0 0 0' }}>
              Welcome back, {user.email}! {/* <- Email asli akan muncul */}
            </p>
          </div>
          <button
            onClick={handleLogout}
            style={{
              padding: '0.75rem 1.5rem',
              backgroundColor: '#f44336',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: 'bold'
            }}
          >
            Logout
          </button>
        </div>

        {/* Main Content */}
        <div style={{ marginBottom: '2rem' }}>
          <h2 style={{ color: '#333', marginBottom: '1rem' }}>Quick Actions</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem'
          }}>
            <div style={{
              padding: '1.5rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backgroundColor: '#f8f9fa'
            }}>
              <h3 style={{ color: '#333', margin: '0 0 0.5rem 0' }}>🌱 Manajemen Lahan</h3>
              <p style={{ color: '#666', margin: 0 }}>
                Kelola data lahan pertanian Anda
              </p>
            </div>

            <div style={{
              padding: '1.5rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backgroundColor: '#f8f9fa'
            }}>
              <h3 style={{ color: '#333', margin: '0 0 0.5rem 0' }}>📊 Monitoring Tanaman</h3>
              <p style={{ color: '#666', margin: 0 }}>
                Pantau pertumbuhan dan kesehatan tanaman
              </p>
            </div>

            <div style={{
              padding: '1.5rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backgroundColor: '#f8f9fa'
            }}>
              <h3 style={{ color: '#333', margin: '0 0 0.5rem 0' }}>📅 Jadwal Penanaman</h3>
              <p style={{ color: '#666', margin: 0 }}>
                Atur jadwal dan rencana penanaman
              </p>
            </div>

            <div style={{
              padding: '1.5rem',
              border: '1px solid #ddd',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              backgroundColor: '#f8f9fa'
            }}>
              <h3 style={{ color: '#333', margin: '0 0 0.5rem 0' }}>💰 Laporan Keuangan</h3>
              <p style={{ color: '#666', margin: 0 }}>
                Lihat laporan keuangan pertanian
              </p>
            </div>
          </div>
        </div>

        {/* User Info Section */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#e3f2fd',
          borderRadius: '8px',
          border: '1px solid #bbdefb'
        }}>
          <h3 style={{ color: '#1976d2', margin: '0 0 1rem 0' }}>Informasi Pengguna</h3>
          <p style={{ color: '#666', margin: 0 }}>
            Dashboard berfungsi dengan baik! Login dan routing sudah bekerja.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
