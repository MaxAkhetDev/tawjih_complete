import React, { useEffect, useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import {
  Container, Box, Typography, Card, CardContent, Button, Select, MenuItem, FormControl,
  InputLabel, Chip, Stack, CircularProgress, Alert, IconButton, Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch, useSelector } from 'react-redux';
import {
  getCandidatures, getOptions, addCandidature, updateCandidature, deleteCandidature
} from '../../Slices/candidatureSlice';

// Utility to reorder array items
const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result.map((item, index) => ({ ...item, ordre_c: index + 1 }));
};

const CandidatureManager = () => {
    const dispatch = useDispatch();
    const { dbCandidatures, options, loading, error } = useSelector((state) => state.candidature);
    const { etudiantInfo, abonnements } = useSelector((state) => state.etudiant);
    const [selectedOption, setSelectedOption] = useState('');

  // Fetch options and candidatures on mount
  useEffect(() => {
    if (etudiantInfo && etudiantInfo?.id) {
      dispatch(getCandidatures(etudiantInfo?.id));
      dispatch(getOptions());
    }
  }, [dispatch, etudiantInfo]);

  // Add a new candidature
  const handleAddCandidature = () => {
    if (!selectedOption) {
      return;
    }
    if (dbCandidatures.find((c) => c.option_id === parseInt(selectedOption))) {
      return;
    }
    dispatch(addCandidature({
      etudiant_id: etudiantInfo?.id,
      option_id: parseInt(selectedOption),
      date_c: new Date().toISOString().split('T')[0],
      ordre_c: dbCandidatures.length + 1,
      status: 'En attente',
    }));
    setSelectedOption('');
  };

  // Delete a candidature
  const handleDeleteCandidature = (candidatureId) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette candidature ?')) {
        dispatch(deleteCandidature(candidatureId));
    }
  };

  // Handle drag-and-drop
  const onDragEnd = (result) => {
    if (!result.destination) return;
    const reorderedCandidatures = reorder(
      dbCandidatures,
      result.source.index,
      result.destination.index
    );
    reorderedCandidatures.forEach((c) => {
      dispatch(updateCandidature({ id: c.id, ordre_c: c.ordre_c }));
    });
  };

  // Render option label
  const getOptionLabel = (option) => {
    const ville = option.ville?.nom_fr || 'Inconnu';
    const universite = option.universite?.nom_fr || 'Inconnu';
    const branche = option.branche?.nom_fr || 'Inconnu';
    return `${branche} - ${universite} (${ville})`;
  };

  // Get status chip color
  const getStatusColor = (status) => {
    switch (status) {
      case 'En attente':
        return 'warning';
      case 'Approuvé':
        return 'success';
      case 'Rejeté':
        return 'error';
      default:
        return 'default';
    }
  };

return (
    <Container maxWidth="md" sx={{ py: 3 }}>
        <Box sx={{ mb: 3 }}>
            <Typography variant="h5" component="h1" fontWeight="bold" gutterBottom>
                Gérer mes candidatures
            </Typography>
        </Box>

        {error && (
            <Alert severity="error" sx={{ mb: 2 }} role="alert">
                {error}
            </Alert>
        )}
        {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                <CircularProgress aria-label="Chargement des candidatures" />
            </Box>
        )}

        {/* Select and Add Candidature */}
        <Box sx={{ mb: 4 }}>
            <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel id="option-select-label">Sélectionner une option</InputLabel>
                <Select
                    labelId="option-select-label"
                    value={selectedOption}
                    label="Sélectionner une option"
                    onChange={(e) => setSelectedOption(e.target.value)}
                    disabled={loading}
                    aria-describedby="option-select-helper"
                >
                    {options.map((option) => (
                        <MenuItem key={option.id} value={option.id}>
                            {getOptionLabel(option)}
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            <Button
                variant="contained"
                onClick={handleAddCandidature}
                disabled={loading || !selectedOption}
                fullWidth
                sx={{ textTransform: 'none', py: 1.5 }}
                aria-label="Ajouter une candidature"
            >
                Ajouter
            </Button>
        </Box>

        {/* Candidatures List with Drag-and-Drop */}
        <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="candidatures">
                {(provided) => (
                    <Stack
                        spacing={2}
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                        sx={{ width: '100%' }}
                    >
                        {dbCandidatures.length === 0 && !loading ? (
                            <Typography color="text.secondary" align="center" sx={{ my: 4 }}>
                                Aucune candidature ajoutée.
                            </Typography>
                        ) : (
                            dbCandidatures
                                .slice()
                                .sort((a, b) => a.ordre_c - b.ordre_c)
                                .map((candidature, index) => {
                                    const option = options.find((o) => o.id === candidature.option_id) || {};
                                    return (
                                        <Draggable
                                            key={candidature.id}
                                            draggableId={candidature.id.toString()}
                                            index={index}
                                        >
                                            {(provided) => (
                                                <Card
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    {...provided.dragHandleProps}
                                                    elevation={2}
                                                    sx={{
                                                        borderRadius: 2,
                                                        transition: 'transform 0.2s',
                                                        '&:hover': { transform: { xs: 'none', sm: 'scale(1.02)' } },
                                                    }}
                                                    role="region"
                                                    aria-labelledby={`candidature-${candidature.id}`}
                                                >
                                                    <CardContent sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
                                                        <Box sx={{ flexGrow: 1 }}>
                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    justifyContent: 'space-between',
                                                                    alignItems: 'center',
                                                                    mb: 1,
                                                                }}
                                                            >
                                                                <Typography
                                                                    variant="subtitle1"
                                                                    fontWeight="bold"
                                                                    id={`candidature-${candidature.id}`}
                                                                >
                                                                    {getOptionLabel(option)}
                                                                </Typography>
                                                                <Chip
                                                                    label={`#${candidature.ordre_c}`}
                                                                    size="small"
                                                                    color="primary"
                                                                    aria-label={`Rang ${candidature.ordre_c}`}
                                                                />
                                                            </Box>
                                                            <Divider sx={{ my: 1 }} />
                                                            <Box
                                                                sx={{
                                                                    display: 'flex',
                                                                    justifyContent: 'space-between',
                                                                    alignItems: 'center',
                                                                }}
                                                            >
                                                                <Chip
                                                                    onClick={() => console.log(`Candidature ID: ${candidature.id}`)}
                                                                    label={candidature.status}
                                                                    color={getStatusColor(candidature.status)}
                                                                    size="small"
                                                                    aria-label={`Statut: ${candidature.status}`}
                                                                />
                                                                <Typography variant="caption" color="text.secondary">
                                                                    {candidature.date_c}
                                                                </Typography>
                                                            </Box>
                                                        </Box>
                                                        <IconButton
                                                            onClick={() => handleDeleteCandidature(candidature.id)}
                                                            disabled={loading}
                                                            aria-label="Supprimer la candidature"
                                                            sx={{ ml: 1 }}
                                                        >
                                                            <DeleteIcon />
                                                        </IconButton>
                                                    </CardContent>
                                                </Card>
                                            )}
                                        </Draggable>
                                    );
                                })
                        )}
                        {provided.placeholder}
                    </Stack>
                )}
            </Droppable>
        </DragDropContext>
    </Container>
);
};

export default CandidatureManager;