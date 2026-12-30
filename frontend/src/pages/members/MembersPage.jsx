import React, { useEffect, useState } from 'react';
import {
    Box, Typography, Card, Table, TableBody, TableCell,
    TableContainer, TableHead, TableRow, Chip, IconButton,
    Button, Dialog, DialogTitle, DialogContent, DialogActions,
    TextField, MenuItem, CircularProgress, Alert, Tooltip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import api, { getErrorMessage } from '../../api/axios';
import { useAuth } from '../../context/AuthContext.jsx';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import useConfirm from '../../hooks/useConfirm';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useNavigate } from 'react-router-dom';

const GRADES = ['P0', 'P1', 'P2', 'P3', 'P4'];
const ROLES = ['ADMINISTRATEUR', 'CHEF_DE_PROJET', 'CONSULTANT', 'ANALYSTE', 'EVALUATEUR', 'COMMANDITAIRE', 'AMESE_HQ'];

const gradeColor = { P0: 'default', P1: 'info', P2: 'primary', P3: 'warning', P4: 'error' };

const MembersPage = () => {
    const { hasRole } = useAuth();
    const isAdmin = hasRole('ADMINISTRATEUR');
    const { confirmState, confirm, handleClose, handleConfirm } = useConfirm();
    const navigate = useNavigate();

    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Dialog état
    const [openEdit, setOpenEdit] = useState(false);
    const [openRegister, setOpenRegister] = useState(false);
    const [selectedMember, setSelectedMember] = useState(null);

    const [editForm, setEditForm] = useState({
        fullName: '', filiere: '', grade: '',
        disponibiliteHeures: '', objectifsDeveloppement: '',
        competencesHard: '', competencesSoft: '',
        role: ''
    });

    const [registerForm, setRegisterForm] = useState({
        fullName: '', email: '', password: '',
        filiere: '', grade: 'P0', role: 'ANALYSTE'
    });

    const fetchMembers = async () => {
        try {
            const res = await api.get('/members');
            setMembers(res.data);
        } catch {
            setError('Erreur lors du chargement des membres');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchMembers(); }, []);

    const handleEditOpen = (member) => {
        setSelectedMember(member);
        setEditForm({
            fullName: member.fullName || '',
            filiere: member.filiere || '',
            grade: member.grade || '',
            disponibiliteHeures: member.disponibiliteHeures || '',
            objectifsDeveloppement: member.objectifsDeveloppement || '',
            competencesHard: member.competencesHard?.join(', ') || '',
            competencesSoft: member.competencesSoft?.join(', ') || '',
            role: member.role || ''
        });
        setOpenEdit(true);
    };

    const handleEditSave = () => {
        confirm({
            title: 'Modifier le membre',
            message: `Voulez-vous vraiment modifier les informations de ${selectedMember?.fullName} ?`,
            variant: 'edit',
            onConfirm: async () => {
                try {
                    await api.put(`/members/${selectedMember.id}`, {
                        ...editForm,
                        disponibiliteHeures: editForm.disponibiliteHeures
                            ? parseInt(editForm.disponibiliteHeures) : null,
                        competencesHard: editForm.competencesHard
                            ? editForm.competencesHard.split(',').map(s => s.trim()) : [],
                        competencesSoft: editForm.competencesSoft
                            ? editForm.competencesSoft.split(',').map(s => s.trim()) : [],
                    });
                    setOpenEdit(false);
                    fetchMembers();
                } catch {
                    setError('Erreur lors de la modification');
                }
            }
        });
    };

    const handleRegister = () => {
        confirm({
            title: 'Ajouter un membre',
            message: `Voulez-vous créer le compte de ${registerForm.fullName || 'ce membre'} avec le rôle ${registerForm.role} ?`,
            variant: 'member',
            onConfirm: async () => {
                try {
                    await api.post('/auth/register', registerForm);
                    setOpenRegister(false);
                    setRegisterForm({
                        fullName: '', email: '', password: '',
                        filiere: '', grade: 'P0', role: 'ANALYSTE'
                    });
                    fetchMembers();
                } catch (err) {
                    setError(getErrorMessage(err, 'Erreur lors de la création du membre'));
                }
            }
        });
    };

    const handleDelete = (id, name) => {
        confirm({
            title: 'Supprimer le membre',
            message: `Vous êtes sur le point de supprimer ${name}. Cette action est irréversible.`,
            variant: 'delete',
            onConfirm: async () => {
                try {
                    await api.delete(`/members/${id}`);
                    fetchMembers();
                } catch {
                    setError('Erreur lors de la suppression');
                }
            }
        });
    };

    if (loading) return <Box display="flex" justifyContent="center" mt={10}><CircularProgress /></Box>;

    return (
        <Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
                <Typography variant="h5" fontWeight="bold" color="#1a237e">
                    Membres
                </Typography>
                {isAdmin && (
                    <Button variant="contained" startIcon={<PersonAddIcon />}
                        onClick={() => setOpenRegister(true)}
                        sx={{ bgcolor: '#1a237e' }}>
                        Nouveau membre
                    </Button>
                )}
            </Box>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Card sx={{ boxShadow: 2 }}>
                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                            <TableRow>
                                <TableCell><b>Nom</b></TableCell>
                                <TableCell><b>Email</b></TableCell>
                                <TableCell><b>Filière</b></TableCell>
                                <TableCell><b>Grade</b></TableCell>
                                <TableCell><b>Rôle</b></TableCell>
                                <TableCell><b>Score 360°</b></TableCell>
                                <TableCell><b>Dispo (h/sem)</b></TableCell>
                                {isAdmin && <TableCell><b>Actions</b></TableCell>}
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {members.map((member) => (
                                <TableRow key={member.id} hover>
                                    <TableCell>{member.fullName}</TableCell>
                                    <TableCell>{member.email}</TableCell>
                                    <TableCell>{member.filiere || '—'}</TableCell>
                                    <TableCell>
                                        <Chip label={member.grade} size="small"
                                            color={gradeColor[member.grade] || 'default'} />
                                    </TableCell>
                                    <TableCell>
                                        <Chip label={member.role} size="small" variant="outlined" />
                                    </TableCell>
                                    <TableCell>
                                        {member.score360 ? member.score360.toFixed(2) : '—'}
                                    </TableCell>
                                    <TableCell>{member.disponibiliteHeures ?? '—'}</TableCell>
                                    {isAdmin && (
                                        <TableCell>
                                            <Tooltip title="Voir le profil">
                                                <IconButton size="small" color="primary"
                                                    onClick={() => navigate(`/members/${member.id}`)}>
                                                    <VisibilityIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Modifier">
                                                <IconButton size="small" onClick={() => handleEditOpen(member)}>
                                                    <EditIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Supprimer">
                                                <IconButton size="small" color="error"
                                                    onClick={() => handleDelete(member.id, member.fullName)}>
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

            {/* Dialog Modifier */}
            <Dialog open={openEdit} onClose={() => setOpenEdit(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Modifier le membre</DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField label="Nom complet" fullWidth value={editForm.fullName}
                        onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })} />
                    <TextField label="Filière" fullWidth value={editForm.filiere}
                        onChange={(e) => setEditForm({ ...editForm, filiere: e.target.value })} />
                    <TextField label="Grade" select fullWidth value={editForm.grade}
                        onChange={(e) => setEditForm({ ...editForm, grade: e.target.value })}>
                        {GRADES.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
                    </TextField>
                    <TextField label="Rôle" select fullWidth value={editForm.role}
                        onChange={(e) => setEditForm({ ...editForm, role: e.target.value })}>
                        {ROLES.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                    </TextField>
                    <TextField label="Disponibilité (h/semaine)" type="number" fullWidth
                        value={editForm.disponibiliteHeures}
                        onChange={(e) => setEditForm({ ...editForm, disponibiliteHeures: e.target.value })} />
                    <TextField label="Compétences hard (séparées par des virgules)"
                        fullWidth value={editForm.competencesHard}
                        onChange={(e) => setEditForm({ ...editForm, competencesHard: e.target.value })} />
                    <TextField label="Compétences soft (séparées par des virgules)"
                        fullWidth value={editForm.competencesSoft}
                        onChange={(e) => setEditForm({ ...editForm, competencesSoft: e.target.value })} />
                    <TextField label="Objectifs de développement" fullWidth multiline rows={3}
                        value={editForm.objectifsDeveloppement}
                        onChange={(e) => setEditForm({ ...editForm, objectifsDeveloppement: e.target.value })} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenEdit(false)}>Annuler</Button>
                    <Button variant="contained" onClick={handleEditSave}
                        sx={{ bgcolor: '#1a237e' }}>Sauvegarder</Button>
                </DialogActions>
            </Dialog>

            {/* Dialog Nouveau membre */}
            <Dialog open={openRegister} onClose={() => setOpenRegister(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Nouveau membre</DialogTitle>
                <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <TextField label="Nom complet" fullWidth value={registerForm.fullName}
                        onChange={(e) => setRegisterForm({ ...registerForm, fullName: e.target.value })} />
                    <TextField label="Email" type="email" fullWidth value={registerForm.email}
                        onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })} />
                    <TextField label="Mot de passe" type="password" fullWidth value={registerForm.password}
                        onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })} />
                    <TextField label="Filière" fullWidth value={registerForm.filiere}
                        onChange={(e) => setRegisterForm({ ...registerForm, filiere: e.target.value })} />
                    <TextField label="Grade" select fullWidth value={registerForm.grade}
                        onChange={(e) => setRegisterForm({ ...registerForm, grade: e.target.value })}>
                        {GRADES.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
                    </TextField>
                    <TextField label="Rôle" select fullWidth value={registerForm.role}
                        onChange={(e) => setRegisterForm({ ...registerForm, role: e.target.value })}>
                        {ROLES.map(r => <MenuItem key={r} value={r}>{r}</MenuItem>)}
                    </TextField>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenRegister(false)}>Annuler</Button>
                    <Button variant="contained" onClick={handleRegister}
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

export default MembersPage;