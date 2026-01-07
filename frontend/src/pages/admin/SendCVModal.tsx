import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Chip,
  Box
} from '@mui/material';

interface SendEmailModalProps {
  open: boolean;
  onClose: () => void;
  onSend: (data: {
    to: string[];
    cc: string[];
    cci: string[];
    subject: string;
    body: string;
  }) => void;
  selectedCount:number;
}

export default function SendEmailModal({ open, onClose, onSend  , selectedCount}: SendEmailModalProps) {
  const [to, setTo] = useState<string[]>([]);
  const [toInput, setToInput] = useState('');
  const [cc, setCC] = useState<string[]>([]);
  const [ccInput, setCCInput] = useState('');
  const [cci, setCCI] = useState<string[]>([]);
  const [cciInput, setCCIInput] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  // Fonction pour ajouter un email en chip
  const addEmail = (input: string, list: string[], setList: Function, setInput: Function) => {
    const emails = input
      .split(/[,;]+/)          // séparer par , ou ;
      .map(e => e.trim())
      .filter(e => e && !list.includes(e)); // éviter les doublons
    if (emails.length) {
      setList([...list, ...emails]);
      setInput('');
    }
  };

  // Supprimer un chip
  const removeEmail = (email: string, list: string[], setList: Function) => {
    setList(list.filter(e => e !== email));
  };

  const handleSend = () => {
    onSend({ to, cc, cci, subject, body });
    // reset
    // setTo([]);
    // setCC([]);
    // setCCI([]);
    // setToInput('');
    // setCCInput('');
    // setCCIInput('');
    // setSubject('');
    // setBody('');
    // onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Envoyer un Email</DialogTitle>
      <DialogContent className="flex flex-col gap-3">
        {/* TO */}
        <Box>
          <TextField
            label="To"
            value={toInput}
            onChange={e => setToInput(e.target.value)}
            onKeyDown={e => {
              if (['Enter', 'Tab', ','].includes(e.key)) {
                e.preventDefault();
                addEmail(toInput, to, setTo, setToInput);
              }
            }}
            fullWidth
            placeholder="Ex: email@example.com"
          />
          <Box className="flex flex-wrap gap-1 mt-1">
            {to.map(email => (
              <Chip
                key={email}
                label={email}
                onDelete={() => removeEmail(email, to, setTo)}
                color="primary"
              />
            ))}
          </Box>
        </Box>

        {/* CC */}
        <Box>
          <TextField
            label="CC"
            value={ccInput}
            onChange={e => setCCInput(e.target.value)}
            onKeyDown={e => {
              if (['Enter', 'Tab', ','].includes(e.key)) {
                e.preventDefault();
                addEmail(ccInput, cc, setCC, setCCInput);
              }
            }}
            fullWidth
            placeholder="Ex: email@example.com"
          />
          <Box className="flex flex-wrap gap-1 mt-1">
            {cc.map(email => (
              <Chip
                key={email}
                label={email}
                onDelete={() => removeEmail(email, cc, setCC)}
                color="secondary"
              />
            ))}
          </Box>
        </Box>

        {/* CCI */}
        <Box>
          <TextField
            label="CCI"
            value={cciInput}
            onChange={e => setCCIInput(e.target.value)}
            onKeyDown={e => {
              if (['Enter', 'Tab', ','].includes(e.key)) {
                e.preventDefault();
                addEmail(cciInput, cci, setCCI, setCCIInput);
              }
            }}
            fullWidth
            placeholder="Ex: email@example.com"
          />
          <Box className="flex flex-wrap gap-1 mt-1">
            {cci.map(email => (
              <Chip
                key={email}
                label={email}
                onDelete={() => removeEmail(email, cci, setCCI)}
                color="default"
              />
            ))}
          </Box>
        </Box>

        {/* Objet */}
        <TextField
          label="Objet"
          value={subject}
          onChange={e => setSubject(e.target.value)}
          fullWidth
        />

        {/* Description */}
        <TextField
          label="Description"
          value={body}
          onChange={e => setBody(e.target.value)}
          fullWidth
          multiline
          rows={5}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="inherit">Annuler</Button>
        <Button
          onClick={handleSend}
          variant="contained"
          color="primary"
          disabled={to.length === 0}
        >
          Envoyer
        </Button>
      </DialogActions>
    </Dialog>
  );
}
