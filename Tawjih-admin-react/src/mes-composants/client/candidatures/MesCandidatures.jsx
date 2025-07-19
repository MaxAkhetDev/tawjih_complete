import React, { useEffect } from 'react';
import {
  Container, Box, Typography, Card, CardContent, CircularProgress, Alert, Button, Chip,
  Stack, Divider
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCandidatures } from '../../Slices/candidatureSlice';
// import { getCandidatures } from './candidatureSlice';

const MesCandidatures = () => {
//   const { etudiantId } = useParams();
  const dispatch = useDispatch();
  const { dbCandidatures, loading, error } = useSelector((state) => state.candidature);
  
  const { etudiantInfo } = useSelector((state) => state.etudiant);

  // Fetch candidatures on mount
  useEffect(() => {
    if (etudiantInfo && etudiantInfo?.id) {
      dispatch(getCandidatures(etudiantInfo?.id));
    }
  }, [dispatch, etudiantInfo]);

  // Handle refresh button click
  const handleRefresh = () => {
    if (etudiantInfo && etudiantInfo?.id) {
      dispatch(getCandidatures(etudiantInfo?.id));
    }
  };

  // Render option details
  const getOptionDetails = (candidature) => {
    const ville = candidature.option?.ville?.nom_fr || 'Inconnu';
    const universite = candidature.option?.universite?.nom_fr || 'Inconnu';
    const branche = candidature.option?.branche?.nom_fr || 'Inconnu';
    return { ville, universite, branche };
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
      <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h5" component="h1" fontWeight="bold">
          Mes Candidatures
        </Typography>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={handleRefresh}
          disabled={loading}
          size="small"
          sx={{ textTransform: 'none' }}
        >
          Actualiser
        </Button>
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

      {!loading && dbCandidatures.length === 0 && (
        <Typography color="text.secondary" align="center" sx={{ my: 4 }}>
          Aucune candidature trouvée.
        </Typography>
      )}

      {!loading && dbCandidatures.length > 0 && (
        <Stack spacing={2} sx={{ width: '100%' }}>
          {dbCandidatures.map((candidature) => {
            const { ville, universite, branche } = getOptionDetails(candidature);
            return (
              <Card
                key={candidature.id}
                elevation={2}
                sx={{
                  borderRadius: 2,
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'scale(1.02)' },
                }}
                role="region"
                aria-labelledby={`candidature-${candidature.id}`}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography
                      variant="subtitle1"
                      fontWeight="bold"
                      id={`candidature-${candidature.id}`}
                    >
                      {branche}
                    </Typography>
                    <Chip
                      label={`#${candidature.ordre_c}`}
                      size="small"
                      color="primary"
                      aria-label={`Rang ${candidature.ordre_c}`}
                    />
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    <strong>Université:</strong> {universite}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    <strong>Ville:</strong> {ville}
                  </Typography>
                  <Divider sx={{ my: 1 }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Container>
  );
};

export default MesCandidatures;