import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Card, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, IconButton,
    Button, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, MenuItem, CircularProgress, Alert, Tooltip,
    Tabs, Tab, Rating
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext.jsx';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import useConfirm from '../../hooks/useConfirm';

const emptyProjectEvalForm = {
    projectId: '', evaluateurId: '',
    critereApprentissage: '', critereFaisabilite: '',
    critereImpact: '', critereInnovation: '',
    critereRessources: '', commentaire: ''
};

const empty360Form = {
    membreId: '', projectId: '', source: 'PAIRS',
    technique: '', methodologie: '', travailEquipe: '',
    communication: '', delais: '', commentaire: ''
};

const SOURCES = ['AUTO', 'PAIRS', 'CHEF', 'COMMANDITAIRE'];

const EvaluationsPage = () => {
    const { hasRole } = useAuth();
    const canEvalProject = hasRole('ADMINISTRATEUR') || hasRole('EVALUATEUR');
    const canEval360 = hasRole('ADMINISTRATEUR') || hasRole('CHEF_DE_PROJET') ||
        hasRole('EVALUATEUR') || hasRole('COMMANDITAIRE');
    const { confirmState, confirm, handleClose, handleConfirm } = useConfirm();


    const [tab, setTab] = useState(0);
    const [projectEvals, setProjectEvals] = useState([]);
    const [evals360, setEvals360] = useState([]);
    const [projects, setProjects] = useState([]);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [openProjectEval, setOpenProjectEval] = useState(false);
    const [open360, setOpen360] = useState(false);
    const [projectEvalForm, setProjectEvalForm] = useState(emptyProjectEvalForm);
    const [form360, setForm360] = useState(empty360Form);

    const fetchData = async () => {
        try {
            const [projRes, memRes] = await Promise.all([
                api.get('/projects'),
                api.get('/members'),
            ]);
            setProjects(projRes.data);
            setMembers(memRes.data);

            // Charge les évaluations de tous les projets
            const allProjectEvals = [];
            for (const proj of projRes.data) {
                const res = await api.get(`/evaluations/project/${proj.id}`);
                allProjectEvals.push(...res.data);
            }
            setProjectEvals(allProjectEvals);

            // Charge les évaluations 360 de tous les membres
            const all360 = [];
            for (const mem of memRes.data) {
                const res = await api.get(`/evaluations360/membre/${mem.id}`);
                all360.push(...res.data);
            }
            setEvals360(all360);
        } catch {
            setError('Erreur lors du chargement');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleSaveProjectEval = () => {
        confirm({
            title: 'Créer une évaluation',
            message: 'Voulez-vous soumettre cette évaluation de projet ?',
            variant: 'create',
            onConfirm: async () => {
                try {
                    await api.post('/evaluations', {
                        ...projectEvalForm,
                        critereApprentissage: parseFloat(projectEvalForm.critereApprentissage),
                        critereFaisabilite: parseFloat(projectEvalForm.critereFaisabilite),
                        critereImpact: parseFloat(projectEvalForm.critereImpact),
                        critereInnovation: parseFloat(projectEvalForm.critereInnovation),
                        critereRessources: parseFloat(projectEvalForm.critereRessources),
                    });
                    setOpenProjectEval(false);
                    setProjectEvalForm(emptyProjectEvalForm);
                    fetchData();
                } catch {
                    setError('Erreur lors de la création de l\'évaluation');
                }
            }
        });
    };


    const handleSave360 = () => {
        confirm({
            title: 'Créer une évaluation 360°',
            message: 'Voulez-vous soumettre cette évaluation 360° ?',
            variant: 'create',
            onConfirm: async () => {
                try {
                    await api.post('/evaluations360', {
                        ...form360,
                        technique: parseFloat(form360.technique),
                        methodologie: parseFloat(form360.methodologie),
                        travailEquipe: parseFloat(form360.travailEquipe),
                        communication: parseFloat(form360.communication),
                        delais: parseFloat(form360.delais),
                        projectId: form360.projectId || null,
                    });
                    setOpen360(false);
                    setForm360(empty360Form);
                    fetchData();
                } catch {
                    setError('Erreur lors de la création de l\'évaluation 360°');
                }
            }
        });
    };

    const handleDeleteProjectEval = (id) => {
        confirm({
            title: 'Supprimer l\'évaluation',
            message: 'Voulez-vous supprimer cette évaluation projet ? Cette action est irréversible.',
            variant: 'delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/evaluations/${id}`);
                    fetchData();
                } catch {
                    setError('Erreur lors de la suppression');
                }
            }
        });
    };

    const handleDelete360 = (id) => {
        confirm({
            title: 'Supprimer l\'évaluation 360°',
            message: 'Voulez-vous supprimer cette évaluation 360° ? Le score du membre sera recalculé.',
            variant: 'delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/evaluations360/${id}`);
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
            <Typography variant="h5" fontWeight="bold" color="#1a237e" mb={3}>
                Évaluations
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
                <Tab label="Évaluations Projets" />
                <Tab label="Évaluations 360° Membres" />
            </Tabs>

            {/* Tab Évaluations Projets */}
            {tab === 0 && (
                <Box>
                    <Box display="flex" justifyContent="flex-end" mb={2}>
                        {canEvalProject && (
                            <Button variant="contained" startIcon={<AddIcon />}
                                onClick={() => setOpenProjectEval(true)}
                                sx={{ bgcolor: '#1a237e' }}>
                                Nouvelle évaluation
                            </Button>
                        )}
                    </Box>
                    <Card sx={{ boxShadow: 2 }}>
                        <TableContainer>
                            <Table>
                                <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                                    <TableRow>
                                        <TableCell><b>Projet</b></TableCell>
                                        <TableCell><b>Évaluateur</b></TableCell>
                                        <TableCell><b>Apprentissage</b></TableCell>
                                        <TableCell><b>Faisabilité</b></TableCell>
                                        <TableCell><b>Impact</b></TableCell>
                                        <TableCell><b>Innovation</b></TableCell>
                                        <TableCell><b>Ressources</b></TableCell>
                                        <TableCell><b>Score Total</b></TableCell>
                                        <TableCell><b>Date</b></TableCell>
                                        {hasRole('ADMINISTRATEUR') && <TableCell><b>Actions</b></TableCell>}
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {projectEvals.map((eval_) => (
                                        <TableRow key={eval_.id} hover>
                                            <TableCell>{eval_.projectTitre}</TableCell>
                                            <TableCell>{eval_.evaluateurName}</TableCell>
                                            <TableCell>{eval_.critereApprentissage}</TableCell>
                                            <TableCell>{eval_.critereFaisabilite}</TableCell>
                                            <TableCell>{eval_.critereImpact}</TableCell>
                                            <TableCell>{eval_.critereInnovation}</TableCell>
                                            <TableCell>{eval_.critereRessources}</TableCell>
                                            <TableCell>
                                                <Typography fontWeight="bold" color="#1a237e">
                                                    {eval_.scoreTotal?.toFixed(2)}
                                                </Typography>
                                            </TableCell>
                                            <TableCell>{eval_.date}</TableCell>
                                            {hasRole('ADMINISTRATEUR') && (
                                                <TableCell>
                                                    <Tooltip title="Supprimer">
                                                        <IconButton size="small" color="error"
                                                            onClick={() => handleDeleteProjectEval(eval_.id)}>
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </TableCell>
                                            )}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Card>
                </Box>
            )}

            {/* Tab Évaluations 360° */}
            {tab === 1 && (
                <Box>
                    <Box display="flex" justifyContent="flex-end" mb={2}>
                        {canEval360 && (
                            <Button variant="contained" startIcon={<AddIcon />}
                                onClick={() => setOpen360(true)}
                                sx={{ bgcolor: '#1a237e' }}>
                                Nouvelle évaluation 360°
                            </Button>
                        )}
                    </Box>
                    <Card sx={{ boxShadow: 2 }}>
                        <TableContainer>
                            <Table>
                                <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                                    <TableRow>
                                        <TableCell><b>Membre</b></TableCell>
                                        <TableCell><b>Projet</b></TableCell>
                                        <TableCell><b>Source</b></TableCell>
                                        <TableCell><b>Technique</b></TableCell>
                                        <TableCell><b>Méthodologie</b></TableCell>
                                        <TableCell><b>Travail équipe</b></TableCell>
                                        <TableCell><b>Communication</b></TableCell>
                                        <TableCell><b>Délais</b></TableCell>
                                        <TableCell><b>Score</b></TableCell>
                                        {hasRole('ADMINISTRATEUR') && <TableCell><b>Actions</b></TableCell>}
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {evals360.map((eval_) => (
                                        <TableRow key={eval_.id} hover>
                                            <TableCell>{eval_.membreName}</TableCell>
                                            <TableCell>{eval_.projectTitre || '—'}</TableCell>
                                            <TableCell>{eval_.source}</TableCell>
                                            <TableCell>{eval_.technique}</TableCell>
                                            <TableCell>{eval_.methodologie}</TableCell>
                                            <TableCell>{eval_.travailEquipe}</TableCell>
                                            <TableCell>{eval_.communication}</TableCell>
                                            <TableCell>{eval_.delais}</TableCell>
                                            <TableCell>
                                                <Typography fontWeight="bold" color="#1a237e">
                                                    {eval_.scoreSource?.toFixed(2)}
                                                </Typography>
                                            </TableCell>
                                            {hasRole('ADMINISTRATEUR') && (
                                                <TableCell>
                                                    <Tooltip title="Supprimer">
                                                        <IconButton size="small" color="error"
                                                            onClick={() => handleDelete360(eval_.id)}>
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </TableCell>
                                            )}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Card>
                </Box>
            )}

            {/* Dialog Évaluation Projet */}
            <Dialog open={openProjectEval} onClose={() => setOpenProjectEval(false)}
                maxWidth="sm" fullWidth>
                <DialogTitle>Nouvelle évaluation projet</DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField label="Projet" select fullWidth required
                        value={projectEvalForm.projectId}
                        onChange={(e) => setProjectEvalForm({ ...projectEvalForm, projectId: e.target.value })}>
                        {projects.map(p => (
                            <MenuItem key={p.id} value={p.id}>{p.titre}</MenuItem>
                        ))}
                    </TextField>
                    <TextField label="Évaluateur" select fullWidth required
                        value={projectEvalForm.evaluateurId}
                        onChange={(e) => setProjectEvalForm({ ...projectEvalForm, evaluateurId: e.target.value })}>
                        {members.map(m => (
                            <MenuItem key={m.id} value={m.id}>{m.fullName}</MenuItem>
                        ))}
                    </TextField>
                    {[
                        { key: 'critereApprentissage', label: 'Apprentissage (0-100)' },
                        { key: 'critereFaisabilite', label: 'Faisabilité (0-100)' },
                        { key: 'critereImpact', label: 'Impact (0-100)' },
                        { key: 'critereInnovation', label: 'Innovation (0-100)' },
                        { key: 'critereRessources', label: 'Ressources (0-100)' },
                    ].map(({ key, label }) => (
                        <TextField key={key} label={label} type="number"
                            inputProps={{ min: 0, max: 100 }} fullWidth
                            value={projectEvalForm[key]}
                            onChange={(e) => setProjectEvalForm({ ...projectEvalForm, [key]: e.target.value })} />
                    ))}
                    <TextField label="Commentaire" fullWidth multiline rows={2}
                        value={projectEvalForm.commentaire}
                        onChange={(e) => setProjectEvalForm({ ...projectEvalForm, commentaire: e.target.value })} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenProjectEval(false)}>Annuler</Button>
                    <Button variant="contained" onClick={handleSaveProjectEval}
                        sx={{ bgcolor: '#1a237e' }}>Créer</Button>
                </DialogActions>
            </Dialog>

            {/* Dialog Évaluation 360° */}
            <Dialog open={open360} onClose={() => setOpen360(false)}
                maxWidth="sm" fullWidth>
                <DialogTitle>Nouvelle évaluation 360°</DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField label="Membre évalué" select fullWidth required
                        value={form360.membreId}
                        onChange={(e) => setForm360({ ...form360, membreId: e.target.value })}>
                        {members.map(m => (
                            <MenuItem key={m.id} value={m.id}>{m.fullName}</MenuItem>
                        ))}
                    </TextField>
                    <TextField label="Projet (optionnel)" select fullWidth
                        value={form360.projectId}
                        onChange={(e) => setForm360({ ...form360, projectId: e.target.value })}>
                        <MenuItem value="">— Aucun —</MenuItem>
                        {projects.map(p => (
                            <MenuItem key={p.id} value={p.id}>{p.titre}</MenuItem>
                        ))}
                    </TextField>
                    <TextField label="Source" select fullWidth value={form360.source}
                        onChange={(e) => setForm360({ ...form360, source: e.target.value })}>
                        {SOURCES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
                    </TextField>
                    {[
                        { key: 'technique', label: 'Technique (0-100)' },
                        { key: 'methodologie', label: 'Méthodologie (0-100)' },
                        { key: 'travailEquipe', label: 'Travail équipe (0-100)' },
                        { key: 'communication', label: 'Communication (0-100)' },
                        { key: 'delais', label: 'Délais (0-100)' },
                    ].map(({ key, label }) => (
                        <TextField key={key} label={label} type="number"
                            inputProps={{ min: 0, max: 100 }} fullWidth
                            value={form360[key]}
                            onChange={(e) => setForm360({ ...form360, [key]: e.target.value })} />
                    ))}
                    <TextField label="Commentaire" fullWidth multiline rows={2}
                        value={form360.commentaire}
                        onChange={(e) => setForm360({ ...form360, commentaire: e.target.value })} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen360(false)}>Annuler</Button>
                    <Button variant="contained" onClick={handleSave360}
                        sx={{ bgcolor: '#1a237e' }}>Créer</Button>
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

export default EvaluationsPage;