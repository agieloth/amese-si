import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Card, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Chip, IconButton,
    Button, CircularProgress, Alert, Tooltip, MenuItem,
    Select, FormControl, InputLabel
} from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CalculateIcon from '@mui/icons-material/Calculate';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext.jsx';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import useConfirm from '../../hooks/useConfirm';

const statutColor = {
    SELECTIONNE: 'success',
    REJETE: 'error',
    EN_ATTENTE: 'default'
};

const RankingsPage = () => {
    const { hasRole } = useAuth();
    const isAdmin = hasRole('ADMINISTRATEUR');
    const { confirmState, confirm, handleClose, handleConfirm } = useConfirm();

    const [rankings, setRankings] = useState([]);
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [selectedProject, setSelectedProject] = useState('');
    // const [updatingStatus, setUpdatingStatus] = useState({});

    const fetchData = async () => {
        try {
            const [rankRes, projRes] = await Promise.all([
                api.get('/rankings'),
                api.get('/projects'),
            ]);
            setRankings(rankRes.data);
            setProjects(projRes.data);
        } catch {
            setError('Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleCompute = () => {
        const projet = projects.find(p => p.id === selectedProject);
        confirm({
            title: 'Calculer le classement',
            message: `Voulez-vous calculer le classement pour le projet "${projet?.titre}" ? Les rangs de tous les projets seront recalculés.`,
            variant: 'warning',
            onConfirm: async () => {
                try {
                    await api.post(`/rankings/compute/${selectedProject}`);
                    setSuccess('Classement calculé avec succès !');
                    setSelectedProject('');
                    fetchData();
                    setTimeout(() => setSuccess(''), 3000);
                } catch {
                    setError('Erreur lors du calcul du classement');
                }
            }
        });
    };

    const handleStatusChange = (rankingId, newStatus, projectTitre) => {
        confirm({
            title: 'Modifier le statut',
            message: `Voulez-vous passer le projet "${projectTitre}" au statut "${newStatus}" ?`,
            variant: newStatus === 'SELECTIONNE' ? 'success'
                : newStatus === 'REJETE' ? 'delete' : 'warning',
            onConfirm: async () => {
                try {
                    await api.patch(`/rankings/${rankingId}/status?status=${newStatus}`);
                    fetchData();
                } catch {
                    setError('Erreur lors de la mise à jour du statut');
                }
            }
        });
    };

    const getRankIcon = (rang) => {
        if (rang === 1) return '🥇';
        if (rang === 2) return '🥈';
        if (rang === 3) return '🥉';
        return `#${rang}`;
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
                    Classement des Projets
                </Typography>
                <Box display="flex" alignItems="center" gap={1} sx={{ alignItems: 'center' }}>
                    <EmojiEventsIcon sx={{ color: '#f9a825', fontSize: 32 }} />
                </Box>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

            {/* Section calcul classement */}
            {isAdmin && (
                <Card sx={{ boxShadow: 2, p: 2, mb: 3 }}>
                    <Typography variant="h6" fontWeight="bold" mb={2}>
                        Calculer le classement
                    </Typography>
                    <Box display="flex" gap={2} alignItems="center">
                        <FormControl sx={{ minWidth: 300 }}>
                            <InputLabel>Sélectionner un projet</InputLabel>
                            <Select
                                value={selectedProject}
                                label="Sélectionner un projet"
                                onChange={(e) => setSelectedProject(e.target.value)}
                            >
                                {projects.map(p => (
                                    <MenuItem key={p.id} value={p.id}>{p.titre}</MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                        <Button
                            variant="contained"
                            startIcon={<CalculateIcon />}
                            onClick={handleCompute}
                            disabled={!selectedProject}
                            sx={{ bgcolor: '#1a237e', height: 56 }}
                        >
                            Calculer
                        </Button>
                    </Box>
                </Card>
            )}

            {/* Tableau classement */}
            <Card sx={{ boxShadow: 2 }}>
                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                            <TableRow>
                                <TableCell><b>Rang</b></TableCell>
                                <TableCell><b>Projet</b></TableCell>
                                <TableCell><b>Score moyen</b></TableCell>
                                <TableCell><b>Statut</b></TableCell>
                                {isAdmin && <TableCell><b>Changer statut</b></TableCell>}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rankings.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        <Typography color="text.secondary" py={3}>
                                            Aucun classement disponible — calculez le classement d'un projet d'abord
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                rankings.map((ranking) => (
                                    <TableRow key={ranking.id} hover
                                        sx={{ bgcolor: ranking.rang <= 3 ? '#fffde7' : 'inherit' }}>
                                        <TableCell>
                                            <Typography variant="h6" fontWeight="bold">
                                                {getRankIcon(ranking.rang)}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography fontWeight="bold">{ranking.projectTitre}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography fontWeight="bold" color="#1a237e" variant="h6">
                                                {ranking.moyenneEvaluations?.toFixed(2)}
                                                <Typography component="span" variant="caption"
                                                    color="text.secondary"> / 100</Typography>
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={ranking.statutFinal}
                                                color={statutColor[ranking.statutFinal] || 'default'}
                                            />
                                        </TableCell>
                                        {isAdmin && (
                                            <TableCell>
                                                <FormControl size="small" sx={{ minWidth: 150 }}>
                                                    <Select
                                                        value={ranking.statutFinal}
                                                        onChange={(e) => handleStatusChange(ranking.id, e.target.value, ranking.projectTitre)}
                                                        // disabled={updatingStatus[ranking.id]}
                                                    >
                                                        <MenuItem value="EN_ATTENTE">EN_ATTENTE</MenuItem>
                                                        <MenuItem value="SELECTIONNE">SELECTIONNE</MenuItem>
                                                        <MenuItem value="REJETE">REJETE</MenuItem>
                                                    </Select>
                                                </FormControl>
                                            </TableCell>
                                        )}
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>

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

export default RankingsPage;