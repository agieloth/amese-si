import React, { useEffect, useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography,
  CircularProgress, Alert, Divider, Chip
} from '@mui/material';
import FolderIcon from '@mui/icons-material/Folder';
import PeopleIcon from '@mui/icons-material/People';
import StarIcon from '@mui/icons-material/Star';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import api from '../../api/axios';

const COLORS = ['#1a237e', '#3949ab', '#7986cb', '#c5cae9'];

const StatCard = ({ title, value, icon, color }) => (
  <Card sx={{ boxShadow: 2, borderLeft: `4px solid ${color}` }}>
    <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <Box>
        <Typography variant="body2" color="text.secondary">{title}</Typography>
        <Typography variant="h4" fontWeight="bold" color={color}>{value}</Typography>
      </Box>
      <Box sx={{ color, opacity: 0.8 }}>{icon}</Box>
    </CardContent>
  </Card>
);

const DashboardPage = () => {
  const [projectStats, setProjectStats] = useState(null);
  const [memberStats, setMemberStats] = useState(null);
  const [rankingStats, setRankingStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [projects, members, rankings] = await Promise.all([
          api.get('/dashboard/projects'),
          api.get('/dashboard/members'),
          api.get('/dashboard/rankings'),
        ]);
        setProjectStats(projects.data);
        setMemberStats(members.data);
        setRankingStats(rankings.data);
      } catch {
        setError('Erreur lors du chargement du dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) return (
    <Box display="flex" justifyContent="center" mt={10}>
      <CircularProgress />
    </Box>
  );

  if (error) return <Alert severity="error">{error}</Alert>;

  const projectsByStatusData = projectStats?.projectsByStatus
    ? Object.entries(projectStats.projectsByStatus).map(([name, value]) => ({ name, value }))
    : [];

  const membersByGradeData = memberStats?.membersByGrade
    ? Object.entries(memberStats.membersByGrade).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <Box>
      <Typography variant="h5" fontWeight="bold" color="#1a237e" mb={3}>
        Tableau de bord
      </Typography>

      {/* Cartes statistiques */}
      <Grid container spacing={3} mb={4}>
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <StatCard
            title="Total Projets"
            value={projectStats?.totalProjects ?? 0}
            icon={<FolderIcon sx={{ fontSize: 40 }} />}
            color="#1a237e"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Membres"
            value={memberStats?.totalMembers ?? 0}
            icon={<PeopleIcon sx={{ fontSize: 40 }} />}
            color="#2e7d32"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Score Moyen"
            value={projectStats?.averageScore ?? 0}
            icon={<StarIcon sx={{ fontSize: 40 }} />}
            color="#e65100"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Évaluations"
            value={rankingStats?.totalEvaluations ?? 0}
            icon={<LeaderboardIcon sx={{ fontSize: 40 }} />}
            color="#6a1b9a"
          />
        </Grid>
      </Grid>

      {/* Graphiques */}
      <Grid container spacing={3} mb={4}>
        {/* Projets par statut */}
        <Grid item xs={12} md={6}>
          <Card sx={{ boxShadow: 2, p: 2 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Projets par statut
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={projectsByStatusData} dataKey="value"
                  nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {projectsByStatusData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        {/* Membres par grade */}
        <Grid item xs={12} md={6}>
          <Card sx={{ boxShadow: 2, p: 2 }}>
            <Typography variant="h6" fontWeight="bold" mb={2}>
              Membres par grade
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={membersByGradeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#1a237e" name="Membres" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
      </Grid>

      {/* Top projets */}
      {rankingStats?.topProjects?.length > 0 && (
        <Card sx={{ boxShadow: 2, p: 2 }}>
          <Typography variant="h6" fontWeight="bold" mb={2}>
            Top Projets
          </Typography>
          <Divider sx={{ mb: 2 }} />
          {rankingStats.topProjects.map((project, index) => (
            <Box key={project.id} sx={{
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between', py: 1,
              borderBottom: index < rankingStats.topProjects.length - 1 ? '1px solid #eee' : 'none'
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography fontWeight="bold" color="#1a237e">
                  #{project.rang}
                </Typography>
                <Typography>{project.projectTitre}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography fontWeight="bold">
                  {project.moyenneEvaluations?.toFixed(2)} / 100
                </Typography>
                <Chip
                  label={project.statutFinal}
                  size="small"
                  color={
                    project.statutFinal === 'SELECTIONNE' ? 'success' :
                    project.statutFinal === 'REJETE' ? 'error' : 'default'
                  }
                />
              </Box>
            </Box>
          ))}
        </Card>
      )}
    </Box>
  );
};

export default DashboardPage;