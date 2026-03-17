import { useState } from 'react';

const useConfirm = () => {
  const [confirmState, setConfirmState] = useState({
    open: false,
    title: '',
    message: '',
    variant: 'warning',
    onConfirm: null,
  });

  const confirm = ({ title, message, variant = 'warning', onConfirm }) => {
    setConfirmState({ open: true, title, message, variant, onConfirm });
  };

  const handleClose = () => {
    setConfirmState(prev => ({ ...prev, open: false }));
  };

  const handleConfirm = () => {
    if (confirmState.onConfirm) confirmState.onConfirm();
    handleClose();
  };

  return { confirmState, confirm, handleClose, handleConfirm };
};

export default useConfirm;