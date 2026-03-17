import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Card, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Chip, IconButton,
    Button, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, MenuItem, CircularProgress, Alert, Tooltip,
    LinearProgress
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext.jsx';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import useConfirm from '../../hooks/useConfirm';

const STATUTS = ['A_FAIRE', 'EN_COURS', 'TERMINE'];

const statutColor = {
    A_FAIRE: 'default',
    EN_COURS: 'warning',
    TERMINE: 'success'
};

const emptyForm = {
    projectId: '', titre: '', objectif: '',
    taches: '', responsableId: '',
    echeance: '', statut: 'A_FAIRE', commentaires: ''
};

const MissionsPage = () => {
    const { hasRole } = useAuth();
    const canEdit = hasRole('ADMINISTRATEUR') ||
        hasRole('CHEF_DE_PROJET') || hasRole('CONSULTANT');
    const { confirmState, confirm, handleClose, handleConfirm } = useConfirm();


    const [missions, setMissions] = useState([]);
    const [projects, setProjects] = useState([]);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [openDialog, setOpenDialog] = useState(false);
    const [editingMission, setEditingMission] = useState(null);
    const [form, setForm] = useState(emptyForm);

    const fetchData = async () => {
        try {
            const [misRes, projRes, memRes] = await Promise.all([
                api.get('/missions'),
                api.get('/projects'),
                api.get('/members'),
            ]);
            setMissions(misRes.data);
            setProjects(projRes.data);
            setMembers(memRes.data);
        } catch {
            setError('Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleOpen = (mission = null) => {
        setEditingMission(mission);
        setForm(mission ? {
            projectId: mission.projectId || '',
            titre: mission.titre || '',
            objectif: mission.objectif || '',
            taches: mission.taches?.join(', ') || '',
            responsableId: mission.responsableId || '',
            echeance: mission.echeance || '',
            statut: mission.statut || 'A_FAIRE',
            commentaires: mission.commentaires || '',
        } : emptyForm);
        setOpenDialog(true);
    };

    const handleSave = () => {
        confirm({
            title: editingMission ? 'Modifier la mission' : 'Créer une mission',
            message: editingMission
                ? `Voulez-vous vraiment modifier la mission "${editingMission.titre}" ?`
                : `Voulez-vous créer la mission "${form.titre}" ?`,
            variant: editingMission ? 'edit' : 'create',
            onConfirm: async () => {
                try {
                    const payload = {
                        ...form,
                        taches: form.taches
                            ? form.taches.split(',').map(t => t.trim()).filter(t => t)
                            : [],
                        responsableId: form.responsableId || null,
                        echeance: form.echeance || null,
                    };
                    if (editingMission) {
                        await api.put(`/missions/${editingMission.id}`, payload);
                    } else {
                        await api.post('/missions', payload);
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
            title: 'Supprimer la mission',
            message: `Vous êtes sur le point de supprimer "${titre}". Cette action est irréversible.`,
            variant: 'delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/missions/${id}`);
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
                    Missions
                </Typography>
                {canEdit && (
                    <Button variant="contained" startIcon={<AddIcon />}
                        onClick={() => handleOpen()}
                        sx={{ bgcolor: '#1a237e' }}>
                        Nouvelle mission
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
                                <TableCell><b>Projet</b></TableCell>
                                <TableCell><b>Responsable</b></TableCell>
                                <TableCell><b>Statut</b></TableCell>
                                <TableCell><b>Avancement</b></TableCell>
                                <TableCell><b>Échéance</b></TableCell>
                                {canEdit && <TableCell><b>Actions</b></TableCell>}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {missions.map((mission) => (
                                <TableRow key={mission.id} hover>
                                    <TableCell>
                                        <Typography fontWeight="bold">{mission.titre}</Typography>
                                        {mission.objectif && (
                                            <Typography variant="caption" color="text.secondary"
                                                sx={{
                                                    display: 'block', maxWidth: 200,
                                                    overflow: 'hidden', textOverflow: 'ellipsis',
                                                    whiteSpace: 'nowrap'
                                                }}>
                                                {mission.objectif}
                                            </Typography>
                                        )}
                                    </TableCell>
                                    <TableCell>{mission.projectTitre || '—'}</TableCell>
                                    <TableCell>{mission.responsableName || '—'}</TableCell>
                                    <TableCell>
                                        <Chip label={mission.statut} size="small"
                                            color={statutColor[mission.statut] || 'default'} />
                                    </TableCell>
                                    <TableCell sx={{ minWidth: 150 }}>
                                        <Box display="flex" alignItems="center" gap={1}>
                                            <LinearProgress
                                                variant="determinate"
                                                value={mission.avancement || 0}
                                                sx={{ flexGrow: 1, height: 8, borderRadius: 4 }}
                                            />
                                            <Typography variant="caption">
                                                {mission.avancement || 0}%
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>{mission.echeance || '—'}</TableCell>
                                    {canEdit && (
                                        <TableCell>
                                            <Tooltip title="Modifier">
                                                <IconButton size="small" onClick={() => handleOpen(mission)}>
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            {hasRole('ADMINISTRATEUR') && (
                                                <Tooltip title="Supprimer">
                                                    <IconButton size="small" color="error"
                                                        onClick={() => handleDelete(mission.id, mission.titre)}>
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
                    {editingMission ? 'Modifier la mission' : 'Nouvelle mission'}
                </DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField label="Projet" select fullWidth required value={form.projectId}
                        onChange={(e) => setForm({ ...form, projectId: e.target.value })}>
                        {projects.map(p => (
                            <MenuItem key={p.id} value={p.id}>{p.titre}</MenuItem>
                        ))}
                    </TextField>
                    <TextField label="Titre" fullWidth required value={form.titre}
                        onChange={(e) => setForm({ ...form, titre: e.target.value })} />
                    <TextField label="Objectif" fullWidth multiline rows={2}
                        value={form.objectif}
                        onChange={(e) => setForm({ ...form, objectif: e.target.value })} />
                    <TextField label="Tâches (séparées par des virgules)" fullWidth
                        value={form.taches}
                        onChange={(e) => setForm({ ...form, taches: e.target.value })} />
                    <TextField label="Responsable" select fullWidth value={form.responsableId}
                        onChange={(e) => setForm({ ...form, responsableId: e.target.value })}>
                        <MenuItem value="">— Aucun —</MenuItem>
                        {members.map(m => (
                            <MenuItem key={m.id} value={m.id}>{m.fullName}</MenuItem>
                        ))}
                    </TextField>
                    <TextField label="Échéance" type="date" fullWidth
                        InputLabelProps={{ shrink: true }}
                        value={form.echeance}
                        onChange={(e) => setForm({ ...form, echeance: e.target.value })} />
                    <TextField label="Statut" select fullWidth value={form.statut}
                        onChange={(e) => setForm({ ...form, statut: e.target.value })}>
                        {STATUTS.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                    </TextField>
                    <TextField label="Commentaires" fullWidth multiline rows={2}
                        value={form.commentaires}
                        onChange={(e) => setForm({ ...form, commentaires: e.target.value })} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Annuler</Button>
                    <Button variant="contained" onClick={handleSave}
                        sx={{ bgcolor: '#1a237e' }}>
                        {editingMission ? 'Modifier' : 'Créer'}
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

export default MissionsPage;