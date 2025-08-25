import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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

interface Farm {
  id: number;
  name: string;
  size_hectare: number;
  plant_variety: string;
  planting_date: string;
  user_id: string;
}

const FarmEditForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [farm, setFarm] = useState<Farm | null>(null);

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

  // Fetch existing farm data
  useEffect(() => {
    const fetchFarm = async () => {
      if (!id) {
        setError('Farm ID tidak ditemukan');
        setFetching(false);
        return;
      }

      try {
        setFetching(true);
        const { data, error } = await supabase
          .from('farms')
          .select('*')
          .eq('id', id)
          .eq('user_id', user.id)
          .single();

        if (error) {
          throw error;
        }

        if (!data) {
          setError('Lahan tidak ditemukan');
          setFetching(false);
          return;
        }

        setFarm(data);
        setFormData({
          name: data.name,
          size_hectare: data.size_hectare.toString(),
          plant_variety: data.plant_variety,
          planting_date: data.planting_date
        });
      } catch (err: unknown) {
        const errorMessage = err instanceof Error ? err.message : 'Error fetching farm data';
        setError(errorMessage);
      } finally {
        setFetching(false);
      }
    };

    fetchFarm();
  }, [id, user.id]);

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
      if (!id) {
        throw new Error('Farm ID tidak ditemukan');
      }

      // Convert string values to appropriate types
      const updatedData = {
        name: formData.name,
        size_hektar: parseFloat(formData.size_hectare),
        plant_variety: formData.plant_variety,
        planting_date: formData.planting_date
      };

      const { error } = await supabase
        .from('farms')
        .update(updatedData)
        .eq('id', id)
        .eq('user_id', user.id);

      if (error) {
        throw error;
      }

      setSuccess(true);
      
      // Redirect to farms list after 2 seconds
      setTimeout(() => {
        navigate('/farms');
      }, 2000);

    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Error updating farm';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error && !farm) {
    return (
      <Container maxWidth="sm">
        <Box sx={{ my: 4 }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/farms')}
            variant="outlined"
          >
            Kembali ke Daftar Lahan
          </Button>
        </Box>
      </Container>
    );
  }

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
            Edit Lahan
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
              Lahan berhasil diperbarui! Mengalihkan...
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
              {loading ? <CircularProgress size={24} /> : 'Update Lahan'}
            </Button>
          </form>
        </Paper>
      </Box>
    </Container>
  );
};

export default FarmEditForm;
