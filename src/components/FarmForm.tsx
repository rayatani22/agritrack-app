import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Paper,
  Alert,
  CircularProgress
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';

const FarmForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    size_hectare: '',
    plant_variety: '',
    planting_date: ''
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // Convert string values to appropriate types
      const submissionData = {
        name: formData.name,
        size_hektar: parseFloat(formData.size_hectare),
        plant_variety: formData.plant_variety,
        planting_date: formData.planting_date,
        user_id: user.id
      };

      const { error } = await supabase
        .from('farms')
        .insert([submissionData]);

      if (error) {
        throw error;
      }

      setSuccess(true);
      // Reset form
      setFormData({
        name: '',
        size_hectare: '',
        plant_variety: '',
        planting_date: ''
      });

      // Redirect to farms list after 2 seconds
      setTimeout(() => {
        navigate('/farms');
      }, 2000);

    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Error adding farm';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ my: 4 }}>
        {/* Header dengan tombol kembali */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/farms')}
            sx={{ mr: 2 }}
          >
            Kembali
          </Button>
          <Typography variant="h4" component="h1">
            Tambah Lahan Baru
          </Typography>
        </Box>

        <Paper elevation={3} sx={{ p: 3 }}>
          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Success Alert */}
          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Lahan berhasil ditambahkan! Mengalihkan...
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Nama Lahan"
              name="name"
              value={formData.name}
              onChange={handleChange}
              margin="normal"
              required
              disabled={loading}
            />

            <TextField
              fullWidth
              type="number"
              label="Luas (Hektar)"
              name="size_hectare"
              value={formData.size_hectare}
              onChange={handleChange}
              margin="normal"
              required
              disabled={loading}
              inputProps={{ step: "0.01" }}
            />

            <TextField
              fullWidth
              label="Varietas Tanaman"
              name="plant_variety"
              value={formData.plant_variety}
              onChange={handleChange}
              margin="normal"
              required
              disabled={loading}
            />

            <TextField
              fullWidth
              type="date"
              label="Tanggal Tanam"
              name="planting_date"
              value={formData.planting_date}
              onChange={handleChange}
              margin="normal"
              required
              disabled={loading}
              InputLabelProps={{ shrink: true }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ mt: 3 }}
            >
              {loading ? <CircularProgress size={24} /> : 'Tambah Lahan'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default FarmForm;