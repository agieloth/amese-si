// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Box, TextField, Button, Typography, Alert,
//   CircularProgress, MenuItem, InputAdornment,
//   IconButton, Stepper, Step, StepLabel
// } from '@mui/material';
// import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
// import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
// import VisibilityIcon from '@mui/icons-material/Visibility';
// import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
// import ArrowBackIcon from '@mui/icons-material/ArrowBack';
// import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
// import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// import api from '../../api/axios';
// import { useAuth } from '../../context/AuthContext';

// const GRADES = ['P0', 'P1', 'P2', 'P3', 'P4'];
// const ROLES = [
//   'ADMINISTRATEUR', 'CHEF_DE_PROJET', 'CONSULTANT',
//   'ANALYSTE', 'EVALUATEUR', 'COMMANDITAIRE', 'AMESE_HQ'
// ];

// const STEPS = ['Informations personnelles', 'Accès & rôle', 'Confirmation'];

// const RegisterPage = () => {
//   const [activeStep, setActiveStep] = useState(0);
//   const [form, setForm] = useState({
//     fullName: '', email: '', password: '',
//     confirmPassword: '', filiere: '',
//     grade: 'P0', role: 'ANALYSTE',
//   });
//   const [error, setError] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleNext = () => {
//     setError('');
//     if (activeStep === 0) {
//       if (!form.fullName || !form.email) {
//         setError('Nom et email sont requis');
//         return;
//       }
//     }
//     if (activeStep === 1) {
//       if (!form.password || form.password.length < 6) {
//         setError('Le mot de passe doit contenir au moins 6 caractères');
//         return;
//       }
//       if (form.password !== form.confirmPassword) {
//         setError('Les mots de passe ne correspondent pas');
//         return;
//       }
//     }
//     setActiveStep(prev => prev + 1);
//   };

//   const handleSubmit = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const res = await api.post('/auth/register', {
//         fullName: form.fullName,
//         email: form.email,
//         password: form.password,
//         filiere: form.filiere,
//         grade: form.grade,
//         role: form.role,
//       });
//       login({
//         fullName: res.data.fullName,
//         email: res.data.email,
//         role: res.data.role,
//       }, res.data.token);
//       navigate('/dashboard');
//     } catch {
//       setError('Erreur lors de la création du compte. Email peut-être déjà utilisé.');
//       setActiveStep(0);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const roleColors = {
//     ADMINISTRATEUR: '#e53935', CHEF_DE_PROJET: '#1e88e5',
//     CONSULTANT: '#8e24aa', ANALYSTE: '#00897b',
//     EVALUATEUR: '#43a047', COMMANDITAIRE: '#fb8c00', AMESE_HQ: '#6d4c41',
//   };

//   return (
//     <Box sx={{
//       minHeight: '100vh', display: 'flex',
//       bgcolor: '#f0f2f7',
//     }}>
//       {/* Panneau gauche */}
//       <Box sx={{
//         display: { xs: 'none', md: 'flex' },
//         width: '45%', bgcolor: '#1a237e',
//         flexDirection: 'column',
//         justifyContent: 'center',
//         alignItems: 'center', p: 6,
//         position: 'relative', overflow: 'hidden',
//       }}>
//         <Box sx={{
//           position: 'absolute', width: 400, height: 400,
//           borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)',
//           top: -100, left: -100,
//         }} />
//         <Box sx={{
//           position: 'absolute', width: 300, height: 300,
//           borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)',
//           bottom: -50, right: -80,
//         }} />

//         <Box sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
//           <Box sx={{
//             width: 72, height: 72, borderRadius: 4,
//             bgcolor: 'rgba(255,255,255,0.15)',
//             display: 'flex', alignItems: 'center',
//             justifyContent: 'center', mx: 'auto', mb: 4,
//             border: '1px solid rgba(255,255,255,0.2)',
//           }}>
//             <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: 32 }}>A</Typography>
//           </Box>

//           <Typography variant="h3" fontWeight={900} color="#fff" mb={2}
//             sx={{ letterSpacing: '-1px' }}>
//             AMESE SI
//           </Typography>
//           <Typography variant="h6" color="rgba(255,255,255,0.7)"
//             fontWeight={400} mb={5} lineHeight={1.6}>
//             Rejoignez le système<br />d'information AMESE
//           </Typography>

//           {/* Rôles disponibles */}
//           <Box sx={{ textAlign: 'left' }}>
//             <Typography variant="caption" color="rgba(255,255,255,0.5)"
//               textTransform="uppercase" letterSpacing="1px" fontWeight={700}>
//               Rôles disponibles
//             </Typography>
//             <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1.5 }}>
//               {ROLES.map(role => (
//                 <Box key={role} sx={{
//                   px: 1.5, py: 0.5, borderRadius: 2,
//                   bgcolor: form.role === role
//                     ? 'rgba(255,255,255,0.25)'
//                     : 'rgba(255,255,255,0.08)',
//                   border: `1px solid ${form.role === role
//                     ? 'rgba(255,255,255,0.4)'
//                     : 'rgba(255,255,255,0.1)'}`,
//                   transition: 'all 0.2s',
//                 }}>
//                   <Typography variant="caption" color="#fff" fontWeight={600}>
//                     {role}
//                   </Typography>
//                 </Box>
//               ))}
//             </Box>
//           </Box>
//         </Box>
//       </Box>

//       {/* Panneau droit */}
//       <Box sx={{
//         flex: 1, display: 'flex',
//         alignItems: 'center', justifyContent: 'center', p: 3,
//       }}>
//         <Box sx={{ width: '100%', maxWidth: 460 }}>
//           <Typography variant="h4" fontWeight={800} color="#1a237e" mb={1}
//             sx={{ letterSpacing: '-0.5px' }}>
//             Créer un compte ✨
//           </Typography>
//           <Typography variant="body1" color="text.secondary" mb={4}>
//             Renseignez vos informations pour rejoindre AMESE SI
//           </Typography>

//           {/* Stepper */}
//           <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
//             {STEPS.map((label) => (
//               <Step key={label}>
//                 <StepLabel sx={{
//                   '& .MuiStepLabel-label': { fontSize: '0.75rem', fontWeight: 600 },
//                   '& .MuiStepIcon-root.Mui-active': { color: '#1a237e' },
//                   '& .MuiStepIcon-root.Mui-completed': { color: '#1a237e' },
//                 }}>
//                   {label}
//                 </StepLabel>
//               </Step>
//             ))}
//           </Stepper>

//           {error && (
//             <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
//               {error}
//             </Alert>
//           )}

//           <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>

//             {/* Étape 1 — Infos personnelles */}
//             {activeStep === 0 && (
//               <>
//                 <TextField
//                   fullWidth label="Nom complet" required
//                   value={form.fullName}
//                   onChange={(e) => setForm({ ...form, fullName: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <PersonOutlineIcon sx={{ color: '#9e9e9e', fontSize: 20 }} />
//                       </InputAdornment>
//                     ),
//                   }}
//                   sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
//                 />
//                 <TextField
//                   fullWidth label="Adresse email" type="email" required
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <EmailOutlinedIcon sx={{ color: '#9e9e9e', fontSize: 20 }} />
//                       </InputAdornment>
//                     ),
//                   }}
//                   sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
//                 />
//                 <TextField
//                   fullWidth label="Filière"
//                   value={form.filiere}
//                   onChange={(e) => setForm({ ...form, filiere: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <SchoolOutlinedIcon sx={{ color: '#9e9e9e', fontSize: 20 }} />
//                       </InputAdornment>
//                     ),
//                   }}
//                   sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
//                 />
//               </>
//             )}

//             {/* Étape 2 — Accès & rôle */}
//             {activeStep === 1 && (
//               <>
//                 <TextField
//                   fullWidth label="Mot de passe" required
//                   type={showPassword ? 'text' : 'password'}
//                   value={form.password}
//                   onChange={(e) => setForm({ ...form, password: e.target.value })}
//                   InputProps={{
//                     startAdornment: (
//                       <InputAdornment position="start">
//                         <LockOutlinedIcon sx={{ color: '#9e9e9e', fontSize: 20 }} />
//                       </InputAdornment>
//                     ),
//                     endAdornment: (
//                       <InputAdornment position="end">
//                         <IconButton size="small"
//                           onClick={() => setShowPassword(!showPassword)}>
//                           {showPassword
//                             ? <VisibilityOffIcon fontSize="small" />
//                             : <VisibilityIcon fontSize="small" />}
//                         </IconButton>
//                       </InputAdornment>
//                     ),
//                   }}
//                   sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
//                 />
//                 <TextField
//                   fullWidth label="Confirmer le mot de passe" required
//                   type="password"
//                   value={form.confirmPassword}
//                   onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
//                   sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}
//                 />
//                 <TextField
//                   label="Grade" select fullWidth value={form.grade}
//                   onChange={(e) => setForm({ ...form, grade: e.target.value })}
//                   sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}>
//                   {GRADES.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
//                 </TextField>
//                 <TextField
//                   label="Rôle" select fullWidth value={form.role}
//                   onChange={(e) => setForm({ ...form, role: e.target.value })}
//                   sx={{ '& .MuiOutlinedInput-root': { borderRadius: 3 } }}>
//                   {ROLES.map(r => (
//                     <MenuItem key={r} value={r}>
//                       <Box display="flex" alignItems="center" gap={1}>
//                         <Box sx={{
//                           width: 8, height: 8, borderRadius: '50%',
//                           bgcolor: roleColors[r] || '#1a237e'
//                         }} />
//                         {r}
//                       </Box>
//                     </MenuItem>
//                   ))}
//                 </TextField>
//               </>
//             )}

//             {/* Étape 3 — Confirmation */}
//             {activeStep === 2 && (
//               <Box sx={{
//                 bgcolor: '#f8f9fe', borderRadius: 4,
//                 p: 3, border: '1px solid rgba(26,35,126,0.1)'
//               }}>
//                 <Typography variant="subtitle2" fontWeight={700}
//                   color="#1a237e" mb={2}>
//                   Récapitulatif
//                 </Typography>
//                 {[
//                   { label: 'Nom', value: form.fullName },
//                   { label: 'Email', value: form.email },
//                   { label: 'Filière', value: form.filiere || '—' },
//                   { label: 'Grade', value: form.grade },
//                   { label: 'Rôle', value: form.role },
//                 ].map(({ label, value }) => (
//                   <Box key={label} display="flex" justifyContent="space-between"
//                     py={1} sx={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
//                     <Typography variant="body2" color="text.secondary">{label}</Typography>
//                     <Typography variant="body2" fontWeight={600}>{value}</Typography>
//                   </Box>
//                 ))}
//               </Box>
//             )}

//             {/* Boutons navigation */}
//             <Box display="flex" gap={2} mt={1}>
//               {activeStep > 0 && (
//                 <Button
//                   variant="outlined" startIcon={<ArrowBackIcon />}
//                   onClick={() => setActiveStep(prev => prev - 1)}
//                   sx={{ borderRadius: 3, flex: 1 }}>
//                   Retour
//                 </Button>
//               )}
//               {activeStep < 2 ? (
//                 <Button
//                   variant="contained" endIcon={<ArrowForwardIcon />}
//                   onClick={handleNext}
//                   sx={{
//                     bgcolor: '#1a237e', borderRadius: 3, flex: 1,
//                     '&:hover': { bgcolor: '#283593' },
//                     boxShadow: '0 4px 16px rgba(26,35,126,0.3)',
//                   }}>
//                   Continuer
//                 </Button>
//               ) : (
//                 <Button
//                   variant="contained"
//                   startIcon={loading
//                     ? <CircularProgress size={18} color="inherit" />
//                     : <CheckCircleIcon />}
//                   onClick={handleSubmit}
//                   disabled={loading}
//                   sx={{
//                     bgcolor: '#2e7d32', borderRadius: 3, flex: 1,
//                     '&:hover': { bgcolor: '#1b5e20' },
//                     boxShadow: '0 4px 16px rgba(46,125,50,0.3)',
//                   }}>
//                   {loading ? 'Création...' : 'Créer le compte'}
//                 </Button>
//               )}
//             </Box>
//           </Box>

//           <Box display="flex" justifyContent="center" mt={3}>
//             <Typography variant="body2" color="text.secondary">
//               Déjà un compte ?{' '}
//               <Typography component="span" variant="body2"
//                 color="#1a237e" fontWeight={700}
//                 sx={{ cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
//                 onClick={() => navigate('/login')}>
//                 Se connecter
//               </Typography>
//             </Typography>
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default RegisterPage;