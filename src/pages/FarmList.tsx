import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabaseClient';
import {
  Container,
  Typography,
  Box,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  IconButton,
  Tooltip
} from '@mui/material';
import { Add, Edit, Delete } from '@mui/icons-material';

interface Farm {
  id: number;
  name: string;
  size_hectare: number;
  plant_variety: string;
  planting_date: string;
}

const FarmList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [farms, setFarms] = useState<Farm[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [farmToDelete, setFarmToDelete] = useState<Farm | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchFarms();
  }, [user, navigate]);

  const fetchFarms = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('farms')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setFarms(data || []);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Error fetching farms';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (farm: Farm) => {
    setFarmToDelete(farm);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!farmToDelete || !user) return;

    try {
      setDeleting(true);
      const { error } = await supabase
        .from('farms')
        .delete()
        .eq('id', farmToDelete.id)
        .eq('user_id', user.id);

      if (error) {
        throw error;
      }

      // Refetch data after successful delete
      await fetchFarms();
      setDeleteDialogOpen(false);
      setFarmToDelete(null);
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Error deleting farm';
      setError(errorMessage);
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setFarmToDelete(null);
  };

  if (!user) {
    return null;
  }

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Manajemen Lahan
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/farms/new')}
          >
            Tambah Lahan Baru
          </Button>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* Farms Table */}
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Nama Lahan</strong></TableCell>
                <TableCell><strong>Luas (Hektar)</strong></TableCell>
                <TableCell><strong>Varietas Tanaman</strong></TableCell>
                <TableCell><strong>Tanggal Tanam</strong></TableCell>
                <TableCell><strong>Aksi</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {farms.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    Belum ada data lahan. Klik "Tambah Lahan Baru" untuk menambah.
                  </TableCell>
                </TableRow>
              ) : (
                farms.map((farm) => (
                  <TableRow key={farm.id}>
                    <TableCell>{farm.name}</TableCell>
                    <TableCell>{farm.size_hectare}</TableCell>
                    <TableCell>{farm.plant_variety}</TableCell>
                    <TableCell>
                      {new Date(farm.planting_date).toLocaleDateString('id-ID')}
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Tooltip title="Edit Lahan">
                          <IconButton
                            color="primary"
                            size="small"
                            onClick={() => navigate(`/farms/edit/${farm.id}`)}
                          >
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Hapus Lahan">
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => handleDeleteClick(farm)}
                          >
                            <Delete />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
      >
        <DialogTitle id="delete-dialog-title">
          Konfirmasi Hapus Lahan
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-dialog-description">
            Apakah Anda yakin ingin menghapus lahan "{farmToDelete?.name}"? 
            Tindakan ini tidak dapat dibatalkan.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel} disabled={deleting}>
            Batal
          </Button>
          <Button 
            onClick={handleDeleteConfirm} 
            color="error" 
            variant="contained"
            disabled={deleting}
            startIcon={deleting ? <CircularProgress size={16} /> : null}
          >
            {deleting ? 'Menghapus...' : 'Hapus'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default FarmList;