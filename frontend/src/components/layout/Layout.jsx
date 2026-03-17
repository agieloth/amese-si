import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box, Drawer, AppBar, Toolbar, Typography, List, ListItem,
  ListItemButton, ListItemIcon, ListItemText, IconButton, Avatar,
  Menu, MenuItem, Divider, Chip, Tooltip
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import FolderIcon from '@mui/icons-material/Folder';
import AssignmentIcon from '@mui/icons-material/Assignment';
import StarIcon from '@mui/icons-material/Star';
import LeaderboardIcon from '@mui/icons-material/Leaderboard';
import LibraryBooksIcon from '@mui/icons-material/LibraryBooks';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LogoutIcon from '@mui/icons-material/Logout';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import { useAuth } from '../../context/AuthContext';

const DRAWER_WIDTH = 268;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard', color: '#4f6ef7' },
  { text: 'Membres', icon: <PeopleIcon />, path: '/members', color: '#06b6d4' },
  { text: 'Projets', icon: <FolderIcon />, path: '/projects', color: '#8b5cf6' },
  { text: 'Missions', icon: <AssignmentIcon />, path: '/missions', color: '#f59e0b' },
  { text: 'Évaluations', icon: <StarIcon />, path: '/evaluations', color: '#10b981' },
  { text: 'Classement', icon: <LeaderboardIcon />, path: '/rankings', color: '#ef4444' },
  { text: 'Capitalisation', icon: <LibraryBooksIcon />, path: '/capitalizations', color: '#ec4899' },
];

const roleColors = {
  ADMINISTRATEUR: '#ef4444', CHEF_DE_PROJET: '#4f6ef7',
  EVALUATEUR: '#10b981', COMMANDITAIRE: '#f59e0b',
  CONSULTANT: '#8b5cf6', ANALYSTE: '#06b6d4', AMESE_HQ: '#ec4899',
};

const Layout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleLogout = () => { logout(); navigate('/login'); };
  const currentPage = menuItems.find(m => m.path === location.pathname);

  return (
    <Box sx={{ display: 'flex', bgcolor: '#f0f4ff', minHeight: '100vh' }}>

      {/* AppBar */}
      <AppBar position="fixed" elevation={0} sx={{
        zIndex: 1201,
        bgcolor: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(79,110,247,0.1)',
        color: '#0f172a',
      }}>
        <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{
              width: 38, height: 38, borderRadius: '12px',
              background: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(79,110,247,0.35)',
            }}>
              <Typography sx={{
                color: '#fff', fontFamily: '"Syne", sans-serif',
                fontWeight: 900, fontSize: 18,
              }}>A</Typography>
            </Box>
            <Box>
              <Typography sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 800, fontSize: '1rem',
                background: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                lineHeight: 1.2,
              }}>
                AMESE SI
              </Typography>
              <Typography variant="caption" sx={{ color: '#94a3b8', lineHeight: 1 }}>
                Comité Projet
              </Typography>
            </Box>
          </Box>

          {/* Page actuelle */}
          {currentPage && (
            <Box sx={{
              display: 'flex', alignItems: 'center', gap: 1,
              px: 2, py: 0.75, borderRadius: 3,
              background: `${currentPage.color}15`,
              border: `1px solid ${currentPage.color}30`,
            }}>
              <Box sx={{ color: currentPage.color, display: 'flex' }}>
                {currentPage.icon}
              </Box>
              <Typography sx={{
                fontFamily: '"Syne", sans-serif',
                fontWeight: 700, color: currentPage.color,
                fontSize: '0.9rem',
              }}>
                {currentPage.text}
              </Typography>
            </Box>
          )}

          {/* Droite */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Tooltip title="Notifications">
              <IconButton size="small" sx={{
                bgcolor: 'rgba(79,110,247,0.08)',
                '&:hover': { bgcolor: 'rgba(79,110,247,0.15)' },
              }}>
                <NotificationsNoneIcon sx={{ color: '#4f6ef7', fontSize: 20 }} />
              </IconButton>
            </Tooltip>

            <Box onClick={(e) => setAnchorEl(e.currentTarget)} sx={{
              display: 'flex', alignItems: 'center', gap: 1.5,
              cursor: 'pointer', borderRadius: 3,
              px: 1.5, py: 0.75,
              border: '1px solid rgba(79,110,247,0.15)',
              bgcolor: 'rgba(79,110,247,0.04)',
              transition: 'all 0.2s ease',
              '&:hover': { bgcolor: 'rgba(79,110,247,0.1)' },
            }}>
              <Avatar sx={{
                width: 32, height: 32,
                background: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
                fontSize: 13, fontWeight: 800,
                fontFamily: '"Syne", sans-serif',
              }}>
                {user?.fullName?.charAt(0)}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" sx={{
                  fontWeight: 700, lineHeight: 1.2, color: '#0f172a',
                  fontFamily: '"Syne", sans-serif',
                }}>
                  {user?.fullName?.split(' ')[0]}
                </Typography>
                <Typography variant="caption" sx={{ color: '#94a3b8', lineHeight: 1 }}>
                  {user?.role}
                </Typography>
              </Box>
              <KeyboardArrowDownIcon sx={{ fontSize: 16, color: '#94a3b8' }} />
            </Box>
          </Box>

          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={{
              sx: {
                borderRadius: 4, minWidth: 220, mt: 1,
                boxShadow: '0 16px 48px rgba(0,0,0,0.12)',
                border: '1px solid rgba(79,110,247,0.1)',
              }
            }}>
            <Box sx={{ px: 2.5, py: 2 }}>
              <Typography sx={{
                fontWeight: 800, fontFamily: '"Syne", sans-serif', color: '#0f172a'
              }}>
                {user?.fullName}
              </Typography>
              <Chip label={user?.role} size="small" sx={{
                mt: 0.5,
                bgcolor: roleColors[user?.role] || '#4f6ef7',
                color: '#fff', fontWeight: 700, fontSize: 11,
                fontFamily: '"DM Sans", sans-serif',
              }} />
            </Box>
            <Divider sx={{ borderColor: 'rgba(79,110,247,0.08)' }} />
            <MenuItem onClick={handleLogout} sx={{
              color: '#ef4444', fontWeight: 600, m: 1,
              borderRadius: 2, fontFamily: '"DM Sans", sans-serif',
              '&:hover': { bgcolor: 'rgba(239,68,68,0.08)' },
            }}>
              <LogoutIcon fontSize="small" sx={{ mr: 1.5 }} />
              Déconnexion
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer variant="permanent" sx={{
        width: DRAWER_WIDTH,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          mt: '64px',
          background: 'linear-gradient(180deg, #080c18 0%, #0d1130 100%)',
          borderRight: '1px solid rgba(255,255,255,0.06)',
          pt: 2, pb: 2,
        }
      }}>
        <List sx={{ px: 1.5 }}>
          {menuItems.map((item, index) => {
            const isActive = location.pathname === item.path;
            return (
              <ListItem key={item.text} disablePadding sx={{
                mb: 0.5,
                opacity: 1,
                animation: `slideUp 0.4s ease ${index * 0.05}s both`,
              }}>
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    borderRadius: 3, py: 1.3,
                    position: 'relative', overflow: 'hidden',
                    background: isActive
                      ? `linear-gradient(135deg, ${item.color}25 0%, ${item.color}10 100%)`
                      : 'transparent',
                    border: isActive
                      ? `1px solid ${item.color}30`
                      : '1px solid transparent',
                    '&:hover': {
                      background: isActive
                        ? `linear-gradient(135deg, ${item.color}30 0%, ${item.color}15 100%)`
                        : 'rgba(255,255,255,0.04)',
                    },
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                  }}
                >
                  {/* Indicateur actif */}
                  {isActive && (
                    <Box sx={{
                      position: 'absolute', left: 0, top: '20%', bottom: '20%',
                      width: 3, borderRadius: '0 4px 4px 0',
                      bgcolor: item.color,
                      boxShadow: `0 0 12px ${item.color}`,
                    }} />
                  )}

                  <ListItemIcon sx={{
                    minWidth: 40,
                    color: isActive ? item.color : 'rgba(255,255,255,0.3)',
                    transition: 'color 0.2s ease',
                    '& svg': {
                      filter: isActive ? `drop-shadow(0 0 6px ${item.color})` : 'none',
                    }
                  }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontWeight: isActive ? 700 : 500,
                      fontSize: '0.88rem',
                      fontFamily: '"DM Sans", sans-serif',
                      color: isActive ? '#fff' : 'rgba(255,255,255,0.45)',
                    }}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        {/* Footer sidebar */}
        <Box sx={{
          mt: 'auto', mx: 2, p: 2,
          borderRadius: 3,
          background: 'rgba(79,110,247,0.08)',
          border: '1px solid rgba(79,110,247,0.15)',
        }}>
          <Typography sx={{
            color: 'rgba(255,255,255,0.5)',
            fontSize: '0.7rem',
            fontFamily: '"DM Sans", sans-serif',
            textAlign: 'center',
          }}>
            AMESE SI © {new Date().getFullYear()}
          </Typography>
        </Box>
      </Drawer>

      {/* Contenu principal */}
      <Box component="main" sx={{
        flexGrow: 1, p: 3,
        mt: '64px',
        ml: `${DRAWER_WIDTH}px`,
        minHeight: 'calc(100vh - 64px)',
        animation: 'fadeIn 0.4s ease',
      }}>
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;