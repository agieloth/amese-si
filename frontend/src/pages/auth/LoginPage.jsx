import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, TextField, Button, Typography, Alert,
  CircularProgress, InputAdornment, IconButton
} from '@mui/material';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useAuth } from '../../context/AuthContext';
import api from '../../api/axios';

const Orb = ({ size, color, top, left, right, bottom, animName, duration }) => (
  <Box sx={{
    position: 'absolute',
    width: size, height: size,
    borderRadius: '50%',
    background: color,
    filter: 'blur(80px)',
    opacity: 0.5,
    top, left, right, bottom,
    animation: `${animName} ${duration} ease-in-out infinite`,
    pointerEvents: 'none',
  }} />
);

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setMounted(true), 50);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/auth/login', form);
      login({
        fullName: res.data.fullName,
        email: res.data.email,
        role: res.data.role,
      }, res.data.token);
      navigate('/dashboard');
    } catch {
      setError('Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh',
      display: 'flex',
      background: '#080c18',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Orbes animés */}
      <Orb size={600} color="radial-gradient(circle, #4f6ef7 0%, transparent 70%)"
        top="-200px" left="-100px" animName="floatOrb1" duration="12s" />
      <Orb size={500} color="radial-gradient(circle, #8b5cf6 0%, transparent 70%)"
        bottom="-150px" right="-100px" animName="floatOrb2" duration="15s" />
      <Orb size={400} color="radial-gradient(circle, #06b6d4 0%, transparent 70%)"
        top="40%" left="30%" animName="floatOrb3" duration="10s" />

      {/* Grille de points décorative */}
      <Box sx={{
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
        pointerEvents: 'none',
      }} />

      {/* Panneau gauche — branding */}
      <Box sx={{
        display: { xs: 'none', lg: 'flex' },
        width: '50%',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        p: 10,
        position: 'relative', zIndex: 1,
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'none' : 'translateX(-30px)',
        transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        {/* Logo animé */}
        <Box sx={{
          width: 80, height: 80, borderRadius: '24px',
          background: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          mb: 5, position: 'relative',
          animation: 'pulseGlow 3s ease-in-out infinite',
          boxShadow: '0 0 40px rgba(79,110,247,0.5)',
        }}>
          <Typography sx={{
            color: '#fff', fontFamily: '"Syne", sans-serif',
            fontWeight: 900, fontSize: 36,
          }}>A</Typography>

          {/* Anneau rotatif */}
          <Box sx={{
            position: 'absolute', inset: -8,
            borderRadius: '32px',
            border: '1px dashed rgba(79,110,247,0.4)',
            animation: 'rotateSlow 20s linear infinite',
          }} />
        </Box>

        <Typography sx={{
          fontFamily: '"Syne", sans-serif',
          fontWeight: 900, fontSize: '3.5rem',
          lineHeight: 1.1, mb: 2,
          background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-2px',
        }}>
          AMESE<br />
          <Box component="span" sx={{
            background: 'linear-gradient(135deg, #4f6ef7 0%, #06b6d4 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Système
          </Box>
        </Typography>

        <Typography sx={{
          color: 'rgba(255,255,255,0.5)',
          fontSize: '1.1rem', mb: 6, lineHeight: 1.7,
          fontFamily: '"DM Sans", sans-serif',
        }}>
          Plateforme d'information du Comité Projet.<br />
          Gérez, évaluez et classifiez vos projets<br />
          avec précision et efficacité.
        </Typography>

        {/* Badges features */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {[
            { icon: '⚡', text: '7 modules intégrés', sub: 'Projets, missions, évaluations...' },
            { icon: '🔐', text: 'Accès sécurisé JWT', sub: '7 rôles avec permissions fines' },
            { icon: '📊', text: 'Dashboards en temps réel', sub: 'Stats et graphiques dynamiques' },
          ].map((f, i) => (
            <Box key={i} sx={{
              display: 'flex', alignItems: 'center', gap: 2,
              p: 2, borderRadius: 3,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              backdropFilter: 'blur(10px)',
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'none' : 'translateX(-20px)',
              transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${0.2 + i * 0.1}s`,
            }}>
              <Box sx={{
                width: 44, height: 44, borderRadius: 2,
                background: 'rgba(79,110,247,0.15)',
                display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 20, flexShrink: 0,
              }}>
                {f.icon}
              </Box>
              <Box>
                <Typography sx={{
                  color: '#fff', fontWeight: 600, fontSize: '0.9rem',
                  fontFamily: '"DM Sans", sans-serif',
                }}>
                  {f.text}
                </Typography>
                <Typography sx={{
                  color: 'rgba(255,255,255,0.4)',
                  fontSize: '0.78rem',
                  fontFamily: '"DM Sans", sans-serif',
                }}>
                  {f.sub}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      {/* Diviseur vertical */}
      <Box sx={{
        display: { xs: 'none', lg: 'block' },
        width: '1px',
        background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.1), transparent)',
        my: 8, position: 'relative', zIndex: 1,
      }} />

      {/* Panneau droit — formulaire */}
      <Box sx={{
        flex: 1, display: 'flex',
        alignItems: 'center', justifyContent: 'center',
        p: 4, position: 'relative', zIndex: 1,
      }}>
        <Box sx={{
          width: '100%', maxWidth: 440,
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'none' : 'translateY(30px)',
          transition: 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s',
        }}>
          {/* Card glassmorphism */}
          <Box sx={{
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(40px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 6,
            p: 5,
            boxShadow: '0 32px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
          }}>
            {/* Header */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1,
                px: 2, py: 0.75, borderRadius: 10,
                background: 'rgba(79,110,247,0.15)',
                border: '1px solid rgba(79,110,247,0.3)',
                mb: 3,
              }}>
                <Box sx={{
                  width: 6, height: 6, borderRadius: '50%',
                  bgcolor: '#4f6ef7',
                  boxShadow: '0 0 8px #4f6ef7',
                  animation: 'pulseGlow 2s ease-in-out infinite',
                }} />
                <Typography sx={{
                  color: '#4f6ef7', fontSize: '0.75rem',
                  fontWeight: 700, letterSpacing: '0.5px',
                  fontFamily: '"Syne", sans-serif',
                }}>
                  PORTAIL SÉCURISÉ
                </Typography>
              </Box>

              <Typography sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800, fontSize: '2rem',
                color: '#fff', lineHeight: 1.2, mb: 1,
                letterSpacing: '-0.5px',
              }}>
                Bon retour 👋
              </Typography>
              <Typography sx={{
                color: 'rgba(255,255,255,0.45)',
                fontSize: '0.9rem',
                fontFamily: '"DM Sans", sans-serif',
              }}>
                Connectez-vous à votre espace de travail AMESE
              </Typography>
            </Box>

            {error && (
              <Alert severity="error" sx={{
                mb: 3, borderRadius: 3,
                bgcolor: 'rgba(239,68,68,0.1)',
                color: '#fca5a5',
                border: '1px solid rgba(239,68,68,0.3)',
                '& .MuiAlert-icon': { color: '#fca5a5' },
                animation: 'slideUp 0.3s ease',
              }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <TextField
                  fullWidth label="Adresse email" type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <EmailOutlinedIcon sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      color: '#fff',
                      '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                      '&:hover fieldset': { borderColor: 'rgba(79,110,247,0.5)' },
                      '&.Mui-focused fieldset': { borderColor: '#4f6ef7' },
                      '&.Mui-focused': { boxShadow: '0 0 0 3px rgba(79,110,247,0.15)' },
                    },
                    '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.35)' },
                    '& .MuiInputLabel-root.Mui-focused': { color: '#4f6ef7' },
                  }}
                />

                <TextField
                  fullWidth label="Mot de passe"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockOutlinedIcon sx={{ color: 'rgba(255,255,255,0.3)', fontSize: 20 }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton size="small"
                          onClick={() => setShowPassword(!showPassword)}
                          sx={{ color: 'rgba(255,255,255,0.3)' }}>
                          {showPassword
                            ? <VisibilityOffIcon fontSize="small" />
                            : <VisibilityIcon fontSize="small" />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      color: '#fff',
                      '& fieldset': { borderColor: 'rgba(255,255,255,0.1)' },
                      '&:hover fieldset': { borderColor: 'rgba(79,110,247,0.5)' },
                      '&.Mui-focused fieldset': { borderColor: '#4f6ef7' },
                      '&.Mui-focused': { boxShadow: '0 0 0 3px rgba(79,110,247,0.15)' },
                    },
                    '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.35)' },
                    '& .MuiInputLabel-root.Mui-focused': { color: '#4f6ef7' },
                  }}
                />

                <Button
                  fullWidth type="submit" variant="contained"
                  size="large" disabled={loading}
                  endIcon={!loading && <ArrowForwardIcon />}
                  sx={{
                    mt: 1,
                    background: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
                    backgroundSize: '200% 200%',
                    borderRadius: 3, py: 1.6,
                    fontSize: '1rem', fontWeight: 700,
                    fontFamily: '"Syne", sans-serif',
                    border: 'none',
                    animation: 'gradientShift 4s ease infinite',
                    boxShadow: '0 8px 32px rgba(79,110,247,0.4)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(79,110,247,0.6)',
                    },
                    '&:active': { transform: 'translateY(0)' },
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                  }}
                >
                  {loading
                    ? <CircularProgress size={22} sx={{ color: '#fff' }} />
                    : 'Se connecter'}
                </Button>
              </Box>
            </form>

            {/* Footer */}
            <Box sx={{
              mt: 4, pt: 3,
              borderTop: '1px solid rgba(255,255,255,0.06)',
              textAlign: 'center',
            }}>
              <Typography sx={{
                color: 'rgba(255,255,255,0.2)',
                fontSize: '0.75rem',
                fontFamily: '"DM Sans", sans-serif',
              }}>
                © {new Date().getFullYear()} AMESE — Accès réservé aux membres autorisés
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;