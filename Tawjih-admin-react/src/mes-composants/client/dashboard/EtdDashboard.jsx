import React, { useEffect } from 'react';
import {
  Container, Box, Typography, Card, CardContent, Button, Grid, CircularProgress, Alert,
  Stack, Avatar, Divider
} from '@mui/material';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getCandidatures } from '../../Slices/candidatureSlice';
import ViewListIcon from '@mui/icons-material/ViewList';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import CancelOutlinedIcon from '@mui/icons-material/CancelOutlined';
import { useTranslation } from 'react-i18next';

const EtudiantDashboard = () => {

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { dbCandidatures, loading, error } = useSelector((state) => state.candidature);
  const { etudiantInfo } = useSelector((state) => state.etudiant);
  const { etudiantId } = useParams();
  const [isSubscribed, setIsSubscribed] = React.useState(false);
  const [checkingSub, setCheckingSub] = React.useState(true);

  // Placeholder student data
  const placeholderStudent = {
    id: etudiantId || '8',
    nom: 'El Idrissi',
    prenom: 'Amine',
    cne: 'G987654321',
    email: 'amine.elidrissi@etudiant.ma',
  };

  // Use real or placeholder student info
  const student = etudiantInfo || placeholderStudent;

  // Fetch candidatures on mount
  useEffect(() => {
    if (student.id) {
      dispatch(getCandidatures(student.id));
      // Check subscription status
      setCheckingSub(true);
      fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:8000/api'}/abonnements/etudiant/${student.id}`)
        .then(res => res.json())
        .then(data => {
          // If any abonnement has status 'active', consider subscribed
          const active = Array.isArray(data) && data.some(ab => ab.status === 'active');
          setIsSubscribed(active);
        })
        .catch(() => setIsSubscribed(false))
        .finally(() => setCheckingSub(false));
    }
  }, [dispatch, student.id]);

  // Placeholder candidatures
  const placeholderCandidatures = [
    {
      id: 1,
      option_id: 101,
      date_c: '2025-06-01',
      ordre_c: 1,
      status: 'En attente',
      option: {
        ville: { nom_fr: 'Casablanca' },
        universite: { nom_fr: 'Université Hassan II' },
        branche: { nom_fr: 'Génie Informatique' },
      },
    },
    {
      id: 2,
      option_id: 102,
      date_c: '2025-06-02',
      ordre_c: 2,
      status: 'Approuvé',
      option: {
        ville: { nom_fr: 'Rabat' },
        universite: { nom_fr: 'Université Mohammed V' },
        branche: { nom_fr: 'Économie et Gestion' },
      },
    },
    {
      id: 3,
      option_id: 103,
      date_c: '2025-06-03',
      ordre_c: 3,
      status: 'Rejeté',
      option: {
        ville: { nom_fr: 'Marrakech' },
        universite: { nom_fr: 'Université Cadi Ayyad' },
        branche: { nom_fr: 'Droit' },
      },
    },
  ];

  // Use real or placeholder candidatures
  const candidatures = dbCandidatures.length > 0 ? dbCandidatures : placeholderCandidatures;

  // Calculate status counts
  const statusCounts = {
    'En attente': candidatures.filter((c) => c.status === 'En attente').length,
    'Approuvé': candidatures.filter((c) => c.status === 'Approuvé').length,
    'Rejeté': candidatures.filter((c) => c.status === 'Rejeté').length,
  };

  // Status styles with light colors
  const statusStyles = {
    'En attente': {
      bgcolor: '#FFF3E0', // Pale yellow
      icon: <HourglassEmptyIcon sx={{ color: '#F57C00' }} />,
      textColor: '#F57C00', // Orange
    },
    'Approuvé': {
      bgcolor: '#E8F5E9', // Pale green
      icon: <CheckCircleOutlineIcon sx={{ color: '#388E3C' }} />,
      textColor: '#388E3C', // Green
    },
    'Rejeté': {
      bgcolor: '#FFEBEE', // Pale red
      icon: <CancelOutlinedIcon sx={{ color: '#D32F2F' }} />,
      textColor: '#D32F2F', // Red
    },
  };

return (
    <Container maxWidth="md" sx={{ py: 3, minHeight: '100vh' }}>
        {/* Header */}
        <Box sx={{ mb: 3, textAlign: 'center' }}>
            <Typography
                variant="h5"
                component="h1"
                fontWeight="bold"
                color="text.primary"
                gutterBottom
            >
                {t("Tableau de bord étudiant")}
            </Typography>
            <Typography variant="body1" color="text.secondary">
                {t("Bonjour")}, {student.prenom} ! {t("Consultez et gérez vos candidatures ici.")}
            </Typography>
            {/* Souscription button for non-subscribed students */}
            {!checkingSub && !isSubscribed && (
              <Button
                variant="contained"
                color="secondary"
                sx={{ mt: 2, borderRadius: 2, textTransform: 'none' }}
                component={Link}
                to="/etudiant/inscription"
                aria-label="Souscrire au plan"
              >
                {t("Souscription")}
              </Button>
            )}
        </Box>

        {/* Error and Loading States */}
        {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }} role="alert">
                {t("Une erreur s'est produite")} : {error}
            </Alert>
        )}
        {loading && (
            <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
                <CircularProgress aria-label={t("Chargement des candidatures")} />
            </Box>
        )}

        {!loading && (
            <Grid container spacing={2} className={"text-center justify-content-center"}>
                {/* Profile Summary Card */}
                <Grid item xs={12} width="100%">
                    <Card
                        elevation={1}
                        sx={{
                            borderRadius: 2,
                            bgcolor: 'white',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        }}
                    >
                        <CardContent sx={{ textAlign: 'center', py: 3 }}>
                            <Avatar
                                sx={{
                                    bgcolor: '#E3F2FD',
                                    color: '#2196F3',
                                    width: 60,
                                    height: 60,
                                    mx: 'auto',
                                    mb: 2,
                                }}
                            >
                                <PersonOutlineIcon fontSize="large" />
                            </Avatar>
                            <Typography variant="h6" fontWeight="bold" color="text.primary">
                                {student.prenom} {student.nom}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                CNE : {student.cne}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                {student.email}
                            </Typography>
                            <Button
                                variant="outlined"
                                color="primary"
                                size="small"
                                sx={{ textTransform: 'none', borderRadius: 2 }}
                                component={Link}
                                to={`/etudiant/informations`}
                                aria-label="Voir mon profil"
                            >
                                {t("Voir mon profil")}
                            </Button>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Status Cards */}
                {['En attente', 'Approuvé', 'Rejeté'].map((status) => (
                    <Grid item xs={12} width="32%" key={status}>
                        <Card
                            elevation={1}
                            sx={{
                                borderRadius: 2,
                                bgcolor: statusStyles[status].bgcolor,
                                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                textAlign: 'center',
                            }}
                        >
                            <CardContent>
                                <Box sx={{ mb: 1 }}>{statusStyles[status].icon}</Box>
                                <Typography
                                    variant="body2"
                                    fontWeight="medium"
                                    color={statusStyles[status].textColor}
                                >
                                    {status}
                                </Typography>
                                <Typography
                                    variant="h5"
                                    fontWeight="bold"
                                    color={statusStyles[status].textColor}
                                >
                                    {statusCounts[status]}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}

                {/* Quick Actions Card */}
                <Grid item xs={12} width="48%">
                    <Card
                        elevation={1}
                        sx={{
                            borderRadius: 2,
                            bgcolor: 'white',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6" fontWeight="bold" color="text.primary" gutterBottom>
                                {t("Actions rapides")}
                            </Typography>
                            <Stack spacing={1.5}>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    component={Link}
                                    to={`/etudiant/candidatures`}
                                    startIcon={<ViewListIcon />}
                                    fullWidth
                                    sx={{
                                        textTransform: 'none',
                                        py: 1.2,
                                        borderRadius: 2,
                                        bgcolor: '#2196F3',
                                        '&:hover': { bgcolor: '#1976D2' },
                                    }}
                                    aria-label="Consulter mes candidatures"
                                >
                                    {t("Consulter mes candidatures")}
                                </Button>
                                <Button
                                    variant="outlined"
                                    color="primary"
                                    component={Link}
                                    to={`/etudiant/modifier_candidatures`}
                                    startIcon={<AddCircleOutlineIcon />}
                                    fullWidth
                                    sx={{
                                        textTransform: 'none',
                                        py: 1.2,
                                        borderRadius: 2,
                                        borderColor: '#2196F3',
                                        color: '#2196F3',
                                        '&:hover': { borderColor: '#1976D2', color: '#1976D2' },
                                    }}
                                    aria-label="Ajouter une candidature"
                                >
                                    {t("Ajouter une candidature")}
                                </Button>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>

                {/* Recent Candidatures Card */}
                <Grid item xs={12} width="48%">
                    <Card
                        elevation={1}
                        sx={{
                            borderRadius: 2,
                            bgcolor: 'white',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                        }}
                    >
                        <CardContent>
                            <Typography variant="h6" fontWeight="bold" color="text.primary" gutterBottom>
                                {t("Candidatures récentes")}
                            </Typography>
                            {candidatures.length === 0 ? (
                                <Typography color="text.secondary" align="center" sx={{ py: 2 }}>
                                    {t("Aucune candidature enregistrée.")}
                                </Typography>
                            ) : (
                                <Stack spacing={1.5}>
                                    {candidatures.slice(0, 3).map((candidature) => {
                                        const option = candidature.option || {};
                                        const ville = option.ville?.nom_fr || 'Inconnu';
                                        const universite = option.universite?.nom_fr || 'Inconnu';
                                        const branche = option.branche?.nom_fr || 'Inconnu';
                                        return (
                                            <Box
                                                key={candidature.id}
                                                sx={{
                                                    p: 1.5,
                                                    borderRadius: 2,
                                                    bgcolor: '#FAFAFA',
                                                    border: '1px solid',
                                                    borderColor: 'divider',
                                                }}
                                                role="region"
                                                aria-labelledby={`candidature-${candidature.id}`}
                                            >
                                                <Typography
                                                    variant="body2"
                                                    fontWeight="bold"
                                                    color="text.primary"
                                                    id={`candidature-${candidature.id}`}
                                                >
                                                    {`${branche} - ${universite} (${ville})`}
                                                </Typography>
                                                <Typography variant="caption" color="text.secondary">
                                                    {t("Rang")} : {candidature.ordre_c} | {t("Soumis le")} : {candidature.date_c}
                                                </Typography>
                                                <Box
                                                    sx={{
                                                        mt: 1,
                                                        display: 'inline-block',
                                                        px: 1,
                                                        py: 0.5,
                                                        bgcolor: statusStyles[candidature.status].bgcolor,
                                                        color: statusStyles[candidature.status].textColor,
                                                        borderRadius: 1,
                                                        fontSize: '0.75rem',
                                                        fontWeight: 'medium',
                                                    }}
                                                    aria-label={`Statut: ${candidature.status}`}
                                                >
                                                    {candidature.status}
                                                </Box>
                                            </Box>
                                        );
                                    })}
                                    {candidatures.length > 3 && (
                                        <Button
                                            variant="text"
                                            color="primary"
                                            component={Link}
                                            to={`/candidatures/${student.id}`}
                                            sx={{ mt: 1, textTransform: 'none' }}
                                            aria-label="Voir toutes les candidatures"
                                        >
                                            {t("Voir toutes les candidatures")}
                                        </Button>
                                    )}
                                </Stack>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        )}
    </Container>
);
};

export default EtudiantDashboard;