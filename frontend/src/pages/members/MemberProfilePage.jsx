import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Typography, CircularProgress, Alert, Button,
  Chip, Avatar, Divider, Card, CardContent, Grid,
  LinearProgress
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DownloadIcon from '@mui/icons-material/Download';
import EmailIcon from '@mui/icons-material/Email';
import SchoolIcon from '@mui/icons-material/School';
import StarIcon from '@mui/icons-material/Star';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import AssignmentIcon from '@mui/icons-material/Assignment';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import api from '../../api/axios';

const roleColors = {
  ADMINISTRATEUR: '#ef4444', CHEF_DE_PROJET: '#4f6ef7',
  EVALUATEUR: '#10b981', COMMANDITAIRE: '#f59e0b',
  CONSULTANT: '#8b5cf6', ANALYSTE: '#06b6d4', AMESE_HQ: '#ec4899',
};

const gradeColors = {
  P0: '#94a3b8', P1: '#06b6d4', P2: '#4f6ef7',
  P3: '#f59e0b', P4: '#ef4444',
};

const MemberProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const [member, setMember] = useState(null);
  const [missions, setMissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [memRes, misRes] = await Promise.all([
          api.get(`/members/${id}`),
          api.get(`/missions`),
        ]);
        setMember(memRes.data);
        // Filtre les missions affectées à ce membre
        setMissions(misRes.data.filter(m => m.responsableId === id));
      } catch {
        setError('Erreur lors du chargement du profil');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      const element = profileRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;

      // Gestion multi-pages si le contenu est long
      let heightLeft = imgHeight * ratio;
      let position = 0;

      pdf.addImage(imgData, 'PNG', imgX, position, imgWidth * ratio, imgHeight * ratio);
      heightLeft -= pdfHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight * ratio;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', imgX, position, imgWidth * ratio, imgHeight * ratio);
        heightLeft -= pdfHeight;
      }

      pdf.save(`fiche_membre_${member.fullName.replace(/\s+/g, '_')}.pdf`);
    } catch {
      setError('Erreur lors de l\'export PDF');
    } finally {
      setExporting(false);
    }
  };

  if (loading) return (
    <Box display="flex" justifyContent="center" mt={10}>
      <CircularProgress />
    </Box>
  );

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!member) return null;

  const score360Percent = member.score360 ? (member.score360 / 100) * 100 : 0;

  return (
    <Box>
      {/* Barre d'actions */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Button startIcon={<ArrowBackIcon />} onClick={() => navigate('/members')}
          sx={{ color: '#4f6ef7', fontWeight: 600 }}>
          Retour aux membres
        </Button>
        <Button
          variant="contained"
          startIcon={exporting ? <CircularProgress size={18} color="inherit" /> : <DownloadIcon />}
          onClick={handleExportPDF}
          disabled={exporting}
          sx={{
            background: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
            borderRadius: 3, fontWeight: 700,
            boxShadow: '0 4px 16px rgba(79,110,247,0.3)',
          }}
        >
          {exporting ? 'Export en cours...' : 'Exporter en PDF'}
        </Button>
      </Box>

      {/* Contenu exportable */}
      <Box ref={profileRef} sx={{ bgcolor: '#fff', borderRadius: 4, overflow: 'hidden' }}>

        {/* Header */}
        <Box sx={{
          background: 'linear-gradient(135deg, #080c18 0%, #1a1f4e 100%)',
          p: 5, position: 'relative', overflow: 'hidden',
        }}>
          {/* Décoration */}
          <Box sx={{
            position: 'absolute', width: 300, height: 300,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(79,110,247,0.3) 0%, transparent 70%)',
            top: -100, right: -50, pointerEvents: 'none',
          }} />

          <Box display="flex" alignItems="center" gap={3}>
            <Avatar sx={{
              width: 90, height: 90,
              background: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
              fontSize: 36, fontWeight: 900,
              fontFamily: '"Syne", sans-serif',
              border: '3px solid rgba(255,255,255,0.2)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
            }}>
              {member.fullName?.charAt(0)}
            </Avatar>
            <Box>
              <Typography sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 900, fontSize: '2rem',
                color: '#fff', letterSpacing: '-0.5px', mb: 1,
              }}>
                {member.fullName}
              </Typography>
              <Box display="flex" gap={1} flexWrap="wrap">
                <Chip label={member.role} size="small" sx={{
                  bgcolor: roleColors[member.role] || '#4f6ef7',
                  color: '#fff', fontWeight: 700,
                }} />
                <Chip label={member.grade} size="small" sx={{
                  bgcolor: gradeColors[member.grade] || '#94a3b8',
                  color: '#fff', fontWeight: 700,
                }} />
              </Box>
            </Box>

            {/* Score 360 */}
            {member.score360 && (
              <Box sx={{ ml: 'auto', textAlign: 'center' }}>
                <Box sx={{
                  width: 80, height: 80, borderRadius: '50%',
                  border: '3px solid #4f6ef7',
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(79,110,247,0.15)',
                }}>
                  <Typography sx={{
                    color: '#fff', fontWeight: 900, fontSize: '1.3rem',
                    fontFamily: '"Syne", sans-serif', lineHeight: 1,
                  }}>
                    {member.score360.toFixed(0)}
                  </Typography>
                  <Typography sx={{
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '0.65rem', lineHeight: 1,
                  }}>
                    /100
                  </Typography>
                </Box>
                <Typography sx={{
                  color: 'rgba(255,255,255,0.5)',
                  fontSize: '0.7rem', mt: 0.5,
                }}>
                  Score 360°
                </Typography>
              </Box>
            )}
          </Box>
        </Box>

        {/* Contenu */}
        <Box sx={{ p: 4 }}>
          <Grid container spacing={3}>

            {/* Informations personnelles */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '100%', border: '1px solid #f0f4ff' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700, color: '#4f6ef7', mb: 2,
                    fontSize: '0.85rem', textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    Informations personnelles
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {[
                      { icon: <EmailIcon />, label: 'Email', value: member.email },
                      { icon: <SchoolIcon />, label: 'Filière', value: member.filiere || '—' },
                      { icon: <AccessTimeIcon />, label: 'Disponibilité', value: member.disponibiliteHeures ? `${member.disponibiliteHeures}h / semaine` : '—' },
                    ].map(({ icon, label, value }) => (
                      <Box key={label} display="flex" alignItems="center" gap={2}>
                        <Box sx={{
                          width: 36, height: 36, borderRadius: 2,
                          bgcolor: '#f0f4ff', display: 'flex',
                          alignItems: 'center', justifyContent: 'center',
                          color: '#4f6ef7', flexShrink: 0,
                        }}>
                          {icon}
                        </Box>
                        <Box>
                          <Typography variant="caption" color="text.secondary"
                            fontWeight={600} display="block">
                            {label}
                          </Typography>
                          <Typography variant="body2" fontWeight={600}>
                            {value}
                          </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Score 360° */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '100%', border: '1px solid #f0f4ff' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700, color: '#4f6ef7', mb: 2,
                    fontSize: '0.85rem', textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    Performance 360°
                  </Typography>
                  {member.score360 ? (
                    <Box>
                      <Box display="flex" justifyContent="space-between" mb={1}>
                        <Typography variant="body2" color="text.secondary">
                          Score global
                        </Typography>
                        <Typography variant="body2" fontWeight={700} color="#4f6ef7">
                          {member.score360.toFixed(2)} / 100
                        </Typography>
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={score360Percent}
                        sx={{
                          height: 10, borderRadius: 5, mb: 3,
                          bgcolor: '#f0f4ff',
                          '& .MuiLinearProgress-bar': {
                            background: 'linear-gradient(90deg, #4f6ef7, #8b5cf6)',
                            borderRadius: 5,
                          }
                        }}
                      />
                      <Box sx={{
                        p: 2, borderRadius: 3,
                        bgcolor: score360Percent >= 75 ? '#f0fdf4' :
                          score360Percent >= 50 ? '#fffbeb' : '#fef2f2',
                        border: `1px solid ${score360Percent >= 75 ? '#bbf7d0' :
                          score360Percent >= 50 ? '#fde68a' : '#fecaca'}`,
                      }}>
                        <Typography variant="body2" fontWeight={700}
                          color={score360Percent >= 75 ? '#16a34a' :
                            score360Percent >= 50 ? '#d97706' : '#dc2626'}>
                          {score360Percent >= 75 ? '🌟 Excellente performance'
                            : score360Percent >= 50 ? '👍 Bonne performance'
                            : '📈 En progression'}
                        </Typography>
                      </Box>
                    </Box>
                  ) : (
                    <Box sx={{
                      textAlign: 'center', py: 3,
                      color: 'text.secondary',
                    }}>
                      <StarIcon sx={{ fontSize: 40, opacity: 0.2, mb: 1 }} />
                      <Typography variant="body2">Aucune évaluation encore</Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Compétences */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ border: '1px solid #f0f4ff' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700, color: '#4f6ef7', mb: 2,
                    fontSize: '0.85rem', textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    Compétences Hard
                  </Typography>
                  {member.competencesHard?.length > 0 ? (
                    <Box display="flex" flexWrap="wrap" gap={1}>
                      {member.competencesHard.map((c, i) => (
                        <Chip key={i} label={c} size="small" sx={{
                          bgcolor: '#f0f4ff', color: '#4f6ef7',
                          fontWeight: 600, border: '1px solid #c7d2fe',
                        }} />
                      ))}
                    </Box>
                  ) : (
                    <Typography variant="body2" color="text.secondary">—</Typography>
                  )}

                  <Divider sx={{ my: 2 }} />

                  <Typography sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700, color: '#8b5cf6', mb: 2,
                    fontSize: '0.85rem', textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    Compétences Soft
                  </Typography>
                  {member.competencesSoft?.length > 0 ? (
                    <Box display="flex" flexWrap="wrap" gap={1}>
                      {member.competencesSoft.map((c, i) => (
                        <Chip key={i} label={c} size="small" sx={{
                          bgcolor: '#f5f3ff', color: '#8b5cf6',
                          fontWeight: 600, border: '1px solid #ddd6fe',
                        }} />
                      ))}
                    </Box>
                  ) : (
                    <Typography variant="body2" color="text.secondary">—</Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Objectifs */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ border: '1px solid #f0f4ff', height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700, color: '#10b981', mb: 2,
                    fontSize: '0.85rem', textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    Objectifs de développement
                  </Typography>
                  {member.objectifsDeveloppement ? (
                    <Typography variant="body2" color="text.secondary"
                      lineHeight={1.7}>
                      {member.objectifsDeveloppement}
                    </Typography>
                  ) : (
                    <Typography variant="body2" color="text.secondary">—</Typography>
                  )}
                </CardContent>
              </Card>
            </Grid>

            {/* Missions affectées */}
            <Grid item xs={12}>
              <Card sx={{ border: '1px solid #f0f4ff' }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography sx={{
                    fontFamily: '"Syne", sans-serif',
                    fontWeight: 700, color: '#f59e0b', mb: 2,
                    fontSize: '0.85rem', textTransform: 'uppercase',
                    letterSpacing: '1px',
                  }}>
                    Missions affectées ({missions.length})
                  </Typography>
                  {missions.length > 0 ? (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {missions.map((mission) => (
                        <Box key={mission.id} sx={{
                          display: 'flex', alignItems: 'center',
                          justifyContent: 'space-between',
                          p: 2, borderRadius: 3,
                          bgcolor: '#fafafa',
                          border: '1px solid #f0f0f0',
                        }}>
                          <Box display="flex" alignItems="center" gap={2}>
                            <Box sx={{
                              width: 36, height: 36, borderRadius: 2,
                              bgcolor: '#fff8e1', display: 'flex',
                              alignItems: 'center', justifyContent: 'center',
                              color: '#f59e0b', flexShrink: 0,
                            }}>
                              <AssignmentIcon fontSize="small" />
                            </Box>
                            <Box>
                              <Typography variant="body2" fontWeight={700}>
                                {mission.titre}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {mission.projectTitre}
                              </Typography>
                            </Box>
                          </Box>
                          <Box display="flex" alignItems="center" gap={2}>
                            <Box sx={{ minWidth: 100 }}>
                              <LinearProgress
                                variant="determinate"
                                value={mission.avancement || 0}
                                sx={{
                                  height: 6, borderRadius: 3,
                                  bgcolor: '#f0f0f0',
                                  '& .MuiLinearProgress-bar': {
                                    background: 'linear-gradient(90deg, #f59e0b, #ef4444)',
                                    borderRadius: 3,
                                  }
                                }}
                              />
                              <Typography variant="caption" color="text.secondary">
                                {mission.avancement || 0}%
                              </Typography>
                            </Box>
                            <Chip
                              label={mission.statut}
                              size="small"
                              color={
                                mission.statut === 'TERMINE' ? 'success' :
                                mission.statut === 'EN_COURS' ? 'warning' : 'default'
                              }
                            />
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  ) : (
                    <Box sx={{ textAlign: 'center', py: 3 }}>
                      <AssignmentIcon sx={{ fontSize: 40, opacity: 0.2, mb: 1 }} />
                      <Typography variant="body2" color="text.secondary">
                        Aucune mission affectée
                      </Typography>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>

          </Grid>

          {/* Footer PDF */}
          <Box sx={{
            mt: 4, pt: 3,
            borderTop: '1px solid #f0f0f0',
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <Typography variant="caption" color="text.secondary">
              AMESE SI — Fiche membre générée le {new Date().toLocaleDateString('fr-FR')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Document confidentiel — Usage interne uniquement
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default MemberProfilePage;