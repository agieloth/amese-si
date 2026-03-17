import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Card, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Chip, IconButton,
    Button, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, MenuItem, CircularProgress, Alert, Tooltip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext.jsx';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import useConfirm from '../../hooks/useConfirm';

const STATUTS = ['PROPOSE', 'EN_COURS', 'TERMINE', 'ARCHIVE'];
const CONFIDENTIALITES = ['PUBLIC', 'INTERNE', 'CONFIDENTIEL'];

const statutColor = {
    PROPOSE: 'info', EN_COURS: 'warning',
    TERMINE: 'success', ARCHIVE: 'default'
};

const emptyForm = {
    titre: '', contexte: '', objectifs: '', livrables: '',
    budgetEstime: '', statut: 'PROPOSE',
    confidentialite: 'INTERNE', porteParId: ''
};

const ProjectsPage = () => {
    const { hasRole } = useAuth();
    const canEdit = hasRole('ADMINISTRATEUR') || hasRole('CHEF_DE_PROJET');
    const { confirmState, confirm, handleClose, handleConfirm } = useConfirm();

    const [projects, setProjects] = useState([]);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [editingProject, setEditingProject] = useState(null);
    const [form, setForm] = useState(emptyForm);

    const fetchData = async () => {
        try {
            const [projRes, memRes] = await Promise.all([
                api.get('/projects'),
                api.get('/members'),
            ]);
            setProjects(projRes.data);
            setMembers(memRes.data);
        } catch {
            setError('Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleOpen = (project = null) => {
        setEditingProject(project);
        setForm(project ? {
            titre: project.titre || '',
            contexte: project.contexte || '',
            objectifs: project.objectifs || '',
            livrables: project.livrables || '',
            budgetEstime: project.budgetEstime || '',
            statut: project.statut || 'PROPOSE',
            confidentialite: project.confidentialite || 'INTERNE',
            porteParId: project.porteParId || '',
        } : emptyForm);
        setOpenDialog(true);
    };

    const handleSave = () => {
        confirm({
            title: editingProject ? 'Modifier le projet' : 'Créer un projet',
            message: editingProject
                ? `Voulez-vous vraiment modifier le projet "${editingProject.titre}" ?`
                : `Voulez-vous créer le projet "${form.titre}" ?`,
            variant: editingProject ? 'edit' : 'create',
            onConfirm: async () => {
                try {
                    const payload = {
                        ...form,
                        budgetEstime: form.budgetEstime ? parseFloat(form.budgetEstime) : null,
                        porteParId: form.porteParId || null,
                    };
                    if (editingProject) {
                        await api.put(`/projects/${editingProject.id}`, payload);
                    } else {
                        await api.post('/projects', payload);
                    }
                    setOpenDialog(false);
                    fetchData();
                } catch {
                    setError('Erreur lors de la sauvegarde');
                }
            }
        });
    };

    const handleDelete = (id, titre) => {
        confirm({
            title: 'Supprimer le projet',
            message: `Vous êtes sur le point de supprimer "${titre}". Toutes les données associées seront perdues.`,
            variant: 'delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/projects/${id}`);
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
                <Typography variant="h5" fontWeight="bold" color="#1a237e">
                    Projets
                </Typography>
                {canEdit && (
                    <Button variant="contained" startIcon={<AddIcon />}
                        onClick={() => handleOpen()}
                        sx={{ bgcolor: '#1a237e' }}>
                        Nouveau projet
                    </Button>
                )}
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Card sx={{ boxShadow: 2 }}>
                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                            <TableRow>
                                <TableCell><b>Titre</b></TableCell>
                                <TableCell><b>Porté par</b></TableCell>
                                <TableCell><b>Statut</b></TableCell>
                                <TableCell><b>Confidentialité</b></TableCell>
                                <TableCell><b>Budget estimé</b></TableCell>
                                <TableCell><b>Score final</b></TableCell>
                                <TableCell><b>Date création</b></TableCell>
                                {canEdit && <TableCell><b>Actions</b></TableCell>}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {projects.map((project) => (
                                <TableRow key={project.id} hover>
                                    <TableCell>
                                        <Typography fontWeight="bold">{project.titre}</Typography>
                                        {project.contexte && (
                                            <Typography variant="caption" color="text.secondary"
                                                sx={{
                                                    display: 'block', maxWidth: 200,
                                                    overflow: 'hidden', textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap'
                                                }}>
                                                {project.contexte}
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>{project.porteParName || '—'}</TableCell>
                                    <TableCell>
                                        <Chip label={project.statut} size="small"
                                            color={statutColor[project.statut] || 'default'} />
                                    </TableCell>
                                    <TableCell>
                                        <Chip label={project.confidentialite} size="small" variant="outlined" />
                                    </TableCell>
                                    <TableCell>
                                        {project.budgetEstime
                                            ? `${project.budgetEstime.toLocaleString()} MAD` : '—'}
                                    </TableCell>
                                    <TableCell>
                                        {project.scoreFinal ? project.scoreFinal.toFixed(2) : '—'}
                                    </TableCell>
                                    <TableCell>{project.dateCreation || '—'}</TableCell>
                                    {canEdit && (
                                        <TableCell>
                                            <Tooltip title="Modifier">
                                                <IconButton size="small" onClick={() => handleOpen(project)}>
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            {hasRole('ADMINISTRATEUR') && (
                                                <Tooltip title="Supprimer">
                                                    <IconButton size="small" color="error"
                                                        onClick={() => handleDelete(project.id, project.titre)}>
                                                        <DeleteIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                        </TableCell>
                                    )}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

            {/* Dialog Créer / Modifier */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)}
                maxWidth="sm" fullWidth>
                <DialogTitle>
                    {editingProject ? 'Modifier le projet' : 'Nouveau projet'}
                </DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField label="Titre" fullWidth required value={form.titre}
                        onChange={(e) => setForm({ ...form, titre: e.target.value })} />
                    <TextField label="Porté par" select fullWidth value={form.porteParId}
                        onChange={(e) => setForm({ ...form, porteParId: e.target.value })}>
                        <MenuItem value="">— Aucun —</MenuItem>
                        {members.map(m => (
                            <MenuItem key={m.id} value={m.id}>{m.fullName}</MenuItem>
                        ))}
                    </TextField>
                    <TextField label="Contexte" fullWidth multiline rows={2}
                        value={form.contexte}
                        onChange={(e) => setForm({ ...form, contexte: e.target.value })} />
                    <TextField label="Objectifs" fullWidth multiline rows={2}
                        value={form.objectifs}
                        onChange={(e) => setForm({ ...form, objectifs: e.target.value })} />
                    <TextField label="Livrables" fullWidth multiline rows={2}
                        value={form.livrables}
                        onChange={(e) => setForm({ ...form, livrables: e.target.value })} />
                    <TextField label="Budget estimé (MAD)" type="number" fullWidth
                        value={form.budgetEstime}
                        onChange={(e) => setForm({ ...form, budgetEstime: e.target.value })} />
                    <TextField label="Statut" select fullWidth value={form.statut}
                        onChange={(e) => setForm({ ...form, statut: e.target.value })}>
                        {STATUTS.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                    </TextField>
                    <TextField label="Confidentialité" select fullWidth value={form.confidentialite}
                        onChange={(e) => setForm({ ...form, confidentialite: e.target.value })}>
                        {CONFIDENTIALITES.map(c => <MenuItem key={c} value={c}>{c}</MenuItem>)}
                    </TextField>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Annuler</Button>
                    <Button variant="contained" onClick={handleSave}
                        sx={{ bgcolor: '#1a237e' }}>
                        {editingProject ? 'Modifier' : 'Créer'}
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

export default ProjectsPage;