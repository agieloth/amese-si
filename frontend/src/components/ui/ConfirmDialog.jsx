import React from 'react';
import {
  Dialog, DialogContent, Box, Typography,
  Button, IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';

const variantConfig = {
  delete: {
    icon: <DeleteOutlineIcon sx={{ fontSize: 32 }} />,
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.1)',
    border: 'rgba(239,68,68,0.25)',
    confirmLabel: 'Supprimer',
    confirmBg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
    confirmShadow: 'rgba(239,68,68,0.4)',
  },
  edit: {
    icon: <EditOutlinedIcon sx={{ fontSize: 32 }} />,
    color: '#4f6ef7',
    bg: 'rgba(79,110,247,0.1)',
    border: 'rgba(79,110,247,0.25)',
    confirmLabel: 'Modifier',
    confirmBg: 'linear-gradient(135deg, #4f6ef7 0%, #8b5cf6 100%)',
    confirmShadow: 'rgba(79,110,247,0.4)',
  },
  create: {
    icon: <AddCircleOutlineIcon sx={{ fontSize: 32 }} />,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    border: 'rgba(16,185,129,0.25)',
    confirmLabel: 'Créer',
    confirmBg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    confirmShadow: 'rgba(16,185,129,0.4)',
  },
  member: {
    icon: <PersonAddAltIcon sx={{ fontSize: 32 }} />,
    color: '#06b6d4',
    bg: 'rgba(6,182,212,0.1)',
    border: 'rgba(6,182,212,0.25)',
    confirmLabel: 'Ajouter',
    confirmBg: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)',
    confirmShadow: 'rgba(6,182,212,0.4)',
  },
  warning: {
    icon: <WarningAmberIcon sx={{ fontSize: 32 }} />,
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
    border: 'rgba(245,158,11,0.25)',
    confirmLabel: 'Confirmer',
    confirmBg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
    confirmShadow: 'rgba(245,158,11,0.4)',
  },
  success: {
    icon: <CheckCircleOutlineIcon sx={{ fontSize: 32 }} />,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    border: 'rgba(16,185,129,0.25)',
    confirmLabel: 'Confirmer',
    confirmBg: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    confirmShadow: 'rgba(16,185,129,0.4)',
  },
};

const ConfirmDialog = ({
  open,
  onClose,
  onConfirm,
  title,
  message,
  variant = 'warning',
  loading = false,
}) => {
  const config = variantConfig[variant] || variantConfig.warning;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          background: 'linear-gradient(145deg, #0d1130 0%, #080c18 100%)',
          border: '1px solid rgba(255,255,255,0.08)',
          borderRadius: 5,
          boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
          overflow: 'hidden',
        }
      }}
    >
      {/* Orbe décoratif */}
      <Box sx={{
        position: 'absolute',
        width: 200, height: 200,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${config.color}20 0%, transparent 70%)`,
        top: -60, right: -60,
        pointerEvents: 'none',
      }} />

      <DialogContent sx={{ p: 4, position: 'relative' }}>
        {/* Bouton fermer */}
        <IconButton
          onClick={onClose}
          size="small"
          sx={{
            position: 'absolute', top: 16, right: 16,
            color: 'rgba(255,255,255,0.3)',
            '&:hover': { color: '#fff', bgcolor: 'rgba(255,255,255,0.08)' },
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>

        {/* Icône */}
        <Box sx={{
          width: 64, height: 64, borderRadius: '20px',
          background: config.bg,
          border: `1px solid ${config.border}`,
          display: 'flex', alignItems: 'center',
          justifyContent: 'center',
          color: config.color,
          mb: 3,
          boxShadow: `0 8px 24px ${config.color}20`,
        }}>
          {config.icon}
        </Box>

        {/* Texte */}
        <Typography sx={{
          fontFamily: '"Syne", sans-serif',
          fontWeight: 800, fontSize: '1.25rem',
          color: '#fff', mb: 1,
          letterSpacing: '-0.3px',
        }}>
          {title}
        </Typography>
        <Typography sx={{
          color: 'rgba(255,255,255,0.45)',
          fontSize: '0.88rem',
          fontFamily: '"DM Sans", sans-serif',
          lineHeight: 1.6, mb: 4,
        }}>
          {message}
        </Typography>

        {/* Boutons */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            fullWidth
            onClick={onClose}
            disabled={loading}
            sx={{
              borderRadius: 3, py: 1.3,
              color: 'rgba(255,255,255,0.5)',
              border: '1px solid rgba(255,255,255,0.1)',
              fontFamily: '"DM Sans", sans-serif',
              fontWeight: 600,
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.06)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.2)',
              },
            }}
          >
            Annuler
          </Button>
          <Button
            fullWidth
            onClick={onConfirm}
            disabled={loading}
            sx={{
              borderRadius: 3, py: 1.3,
              background: config.confirmBg,
              color: '#fff',
              fontFamily: '"Syne", sans-serif',
              fontWeight: 700,
              boxShadow: `0 8px 24px ${config.confirmShadow}`,
              '&:hover': {
                transform: 'translateY(-1px)',
                boxShadow: `0 12px 32px ${config.confirmShadow}`,
              },
              '&:active': { transform: 'translateY(0)' },
              transition: 'all 0.2s ease',
            }}
          >
            {loading ? '...' : config.confirmLabel}
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDialog;