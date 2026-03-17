import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Card, CardContent, Grid, IconButton,
    Button, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, MenuItem, CircularProgress, Alert, Tooltip,
    Chip, Divider
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import LinkIcon from '@mui/icons-material/Link';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import RecommendIcon from '@mui/icons-material/Recommend';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext.jsx';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import useConfirm from '../../hooks/useConfirm';

const emptyForm = {
    projectId: '',
    livrableLien: '',
    leconsApprises: '',
    recommandations: '',
};

const CapitalizationsPage = () => {
    const { hasRole } = useAuth();
    const canEdit = hasRole('ADMINISTRATEUR') || hasRole('CHEF_DE_PROJET');
    const { confirmState, confirm, handleClose, handleConfirm } = useConfirm();

    const [capitalizations, setCapitalizations] = useState([]);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [form, setForm] = useState(emptyForm);

    const fetchData = async () => {
        try {
            const [capRes, projRes] = await Promise.all([
                api.get('/capitalizations'),
                api.get('/projects'),
            ]);
            setCapitalizations(capRes.data);
            setProjects(projRes.data);
        } catch {
            setError('Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleOpen = (item = null) => {
        setEditingItem(item);
        setForm(item ? {
            projectId: item.projectId || '',
            livrableLien: item.livrableLien || '',
            leconsApprises: item.leconsApprises || '',
            recommandations: item.recommandations || '',
        } : emptyForm);
        setOpenDialog(true);
    };

    const handleSave = () => {
        confirm({
            title: editingItem ? 'Modifier la capitalisation' : 'Créer une capitalisation',
            message: editingItem
                ? 'Voulez-vous vraiment modifier cette capitalisation ?'
                : 'Voulez-vous enregistrer cette capitalisation ?',
            variant: editingItem ? 'edit' : 'create',
            onConfirm: async () => {
                try {
                    if (editingItem) {
                        await api.put(`/capitalizations/${editingItem.id}`, form);
                    } else {
                        await api.post('/capitalizations', form);
                    }
                    setOpenDialog(false);
                    fetchData();
                } catch {
                    setError('Erreur lors de la sauvegarde');
                }
            }
        });
    };

    const handleDelete = (id) => {
        confirm({
            title: 'Supprimer la capitalisation',
            message: 'Voulez-vous supprimer cette capitalisation ? Les leçons apprises et recommandations seront perdues.',
            variant: 'delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/capitalizations/${id}`);
                    fetchData();
                } catch {
                    setError('Erreur lors de la suppression');
                }
            }
        });
    };

    if (loading) return (
        <Box display="flex" justifyContent="center" mt={10}>
            <CircularProgress />
        </Box>
    );

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Box display="flex" alignItems="center" gap={1.5}>
                    <Box sx={{
                        width: 44, height: 44, borderRadius: 3,
                        bgcolor: '#1a237e', display: 'flex',
                        alignItems: 'center', justifyContent: 'center'
                    }}>
                        <LibraryBooksIcon sx={{ color: '#fff', fontSize: 22 }} />
                    </Box>
                    <Box>
                        <Typography variant="h5" fontWeight={800} color="#1a237e">
                            Capitalisation
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            {capitalizations.length} entrée{capitalizations.length !== 1 ? 's' : ''}
                        </Typography>
                    </Box>
                </Box>
                {canEdit && (
                    <Button variant="contained" startIcon={<AddIcon />}
                        onClick={() => handleOpen()}
                        sx={{ bgcolor: '#1a237e', borderRadius: 3 }}>
                        Nouvelle capitalisation
                    </Button>
                )}
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}

            {capitalizations.length === 0 ? (
                <Card sx={{ p: 6, textAlign: 'center' }}>
                    <LibraryBooksIcon sx={{ fontSize: 64, color: '#e0e0e0', mb: 2 }} />
                    <Typography variant="h6" color="text.secondary" fontWeight={600}>
                        Aucune capitalisation disponible
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                        Créez votre première capitalisation pour partager les leçons apprises
                    </Typography>
                </Card>
            ) : (
                <Grid container spacing={3}>
                    {capitalizations.map((item) => (
                        <Grid item xs={12} md={6} key={item.id}>
                            <Card sx={{ height: '100%', position: 'relative' }}>
                                <CardContent sx={{ p: 3 }}>
                                    {/* Header */}
                                    <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                                        <Box>
                                            <Chip
                                                label={item.projectTitre}
                                                size="small"
                                                sx={{ bgcolor: '#e8eaf6', color: '#1a237e', fontWeight: 700, mb: 1 }}
                                            />
                                            <Typography variant="caption" color="text.secondary" display="block">
                                                {item.date}
                                            </Typography>
                                        </Box>
                                        {canEdit && (
                                            <Box>
                                                <Tooltip title="Modifier">
                                                    <IconButton size="small" onClick={() => handleOpen(item)}>
                                                        <EditIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                {hasRole('ADMINISTRATEUR') && (
                                                    <Tooltip title="Supprimer">
                                                        <IconButton size="small" color="error"
                                                            onClick={() => handleDelete(item.id)}>
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                )}
                                            </Box>
                                        )}
                                    </Box>

                                    <Divider sx={{ mb: 2 }} />

                                    {/* Livrable */}
                                    {item.livrableLien && (
                                        <Box display="flex" alignItems="flex-start" gap={1.5} mb={2}>
                                            <Box sx={{
                                                width: 32, height: 32, borderRadius: 2,
                                                bgcolor: '#e3f2fd', display: 'flex',
                                                alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                            }}>
                                                <LinkIcon sx={{ fontSize: 16, color: '#1e88e5' }} />
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" fontWeight={700}
                                                    color="text.secondary" textTransform="uppercase"
                                                    letterSpacing="0.5px">
                                                    Livrable
                                                </Typography>
                                                <Typography
                                                    variant="body2"
                                                    component="a"
                                                    href={item.livrableLien}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    sx={{
                                                        display: 'block', color: '#1e88e5',
                                                        textDecoration: 'none', wordBreak: 'break-all',
                                                        '&:hover': { textDecoration: 'underline' }
                                                    }}>
                                                    {item.livrableLien}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    )}

                                    {/* Leçons apprises */}
                                    {item.leconsApprises && (
                                        <Box display="flex" alignItems="flex-start" gap={1.5} mb={2}>
                                            <Box sx={{
                                                width: 32, height: 32, borderRadius: 2,
                                                bgcolor: '#fff8e1', display: 'flex',
                                                alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                            }}>
                                                <LightbulbIcon sx={{ fontSize: 16, color: '#f9a825' }} />
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" fontWeight={700}
                                                    color="text.secondary" textTransform="uppercase"
                                                    letterSpacing="0.5px">
                                                    Leçons apprises
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary" mt={0.5}>
                                                    {item.leconsApprises}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    )}

                                    {/* Recommandations */}
                                    {item.recommandations && (
                                        <Box display="flex" alignItems="flex-start" gap={1.5}>
                                            <Box sx={{
                                                width: 32, height: 32, borderRadius: 2,
                                                bgcolor: '#e8f5e9', display: 'flex',
                                                alignItems: 'center', justifyContent: 'center', flexShrink: 0
                                            }}>
                                                <RecommendIcon sx={{ fontSize: 16, color: '#43a047' }} />
                                            </Box>
                                            <Box>
                                                <Typography variant="caption" fontWeight={700}
                                                    color="text.secondary" textTransform="uppercase"
                                                    letterSpacing="0.5px">
                                                    Recommandations
                                                </Typography>
                                                <Typography variant="body2" color="text.secondary" mt={0.5}>
                                                    {item.recommandations}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    )}
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)}
                maxWidth="sm" fullWidth
                PaperProps={{ sx: { borderRadius: 4 } }}>
                <DialogTitle sx={{ fontWeight: 700 }}>
                    {editingItem ? 'Modifier la capitalisation' : 'Nouvelle capitalisation'}
                </DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField label="Projet" select fullWidth required value={form.projectId}
                        onChange={(e) => setForm({ ...form, projectId: e.target.value })}>
                        {projects.map(p => (
                            <MenuItem key={p.id} value={p.id}>{p.titre}</MenuItem>
                        ))}
                    </TextField>
                    <TextField label="Lien du livrable" fullWidth value={form.livrableLien}
                        placeholder="https://..."
                        onChange={(e) => setForm({ ...form, livrableLien: e.target.value })} />
                    <TextField label="Leçons apprises" fullWidth multiline rows={3}
                        value={form.leconsApprises}
                        onChange={(e) => setForm({ ...form, leconsApprises: e.target.value })} />
                    <TextField label="Recommandations" fullWidth multiline rows={3}
                        value={form.recommandations}
                        onChange={(e) => setForm({ ...form, recommandations: e.target.value })} />
                </DialogContent>
                <DialogActions sx={{ p: 2.5 }}>
                    <Button onClick={() => setOpenDialog(false)}>Annuler</Button>
                    <Button variant="contained" onClick={handleSave}
                        sx={{ bgcolor: '#1a237e' }}>
                        {editingItem ? 'Modifier' : 'Créer'}
                    </Button>
                </DialogActions>
            </Dialog>

            <ConfirmDialog
                open={confirmState.open}
                onClose={handleClose}
                onConfirm={handleConfirm}
                title={confirmState.title}
                message={confirmState.message}
                variant={confirmState.variant}
            />
        </Box>
    );
};

export default CapitalizationsPage;