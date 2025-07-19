import React, { useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {
  Container,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Grid,
  Modal,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from '@mui/material';
import {
  Event as EventIcon,
  CalendarToday,
  Schedule,
  Notifications,
  Sync,
  GetApp,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

const localizer = momentLocalizer(moment);

const eventStyleGetter = (event) => {
  const style = {
    backgroundColor: event.color,
    borderRadius: '5px',
    opacity: 0.8,
    color: 'white',
    border: '0px',
    display: 'block',
  };
  return {
    style,
  };
};

const CalendrierEtudiant = () => {
  const { t } = useTranslation();
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
      id: 1,
      title: 'Date limite - Dépôt de candidature',
      start: new Date(2025, 7, 10, 10, 0),
      end: new Date(2025, 7, 10, 11, 0),
      category: 'candidatures',
      color: '#FF5722',
    },
    {
      id: 2,
      title: 'Entretien - Université X',
      start: new Date(2025, 7, 15, 14, 0),
      end: new Date(2025, 7, 15, 15, 0),
      category: 'candidatures',
      color: '#FF5722',
    },
    {
      id: 3,
      title: 'Paiement - Frais d’inscription',
      start: new Date(2025, 7, 20, 9, 0),
      end: new Date(2025, 7, 20, 9, 30),
      category: 'paiements',
      color: '#4CAF50',
    },
    {
      id: 4,
      title: 'Rendez-vous - Conseiller Y',
      start: new Date(2025, 7, 22, 16, 0),
      end: new Date(2025, 7, 22, 17, 0),
      category: 'rendez-vous',
      color: '#2196F3',
    },
    {
      id: 5,
      title: 'Webinaire - Orientation',
      start: new Date(2025, 7, 25, 18, 0),
      end: new Date(2025, 7, 25, 19, 0),
      category: 'evenements',
      color: '#9C27B0',
    },
  ];

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h4" component="h1">
              {t('Mon Calendrier')}
            </Typography>
            <Box>
              <Button variant="outlined" startIcon={<Sync />} sx={{ mr: 1 }}>
                {t('Synchroniser')}
              </Button>
              <Button variant="contained" startIcon={<GetApp />}>
                {t('Exporter')}
              </Button>
            </Box>
          </Box>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            {['candidatures', 'paiements', 'rendez-vous', 'evenements'].map((category) => (
              <Grid item key={category}>
                <Chip
                  label={t(category)}
                  sx={{
                    backgroundColor:
                      category === 'candidatures'
                        ? '#FF5722'
                        : category === 'paiements'
                        ? '#4CAF50'
                        : category === 'rendez-vous'
                        ? '#2196F3'
                        : '#9C27B0',
                    color: 'white',
                  }}
                />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ height: '70vh' }}>
            <Calendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: '100%' }}
              eventPropGetter={eventStyleGetter}
              onSelectEvent={handleSelectEvent}
              views={['month', 'week', 'day']}
              messages={{
                month: t('Mois'),
                week: t('Semaine'),
                day: t('Jour'),
                today: t('Aujourd\'hui'),
                previous: t('Précédent'),
                next: t('Suivant'),
              }}
            />
          </Box>
        </CardContent>
      </Card>

      <Modal open={!!selectedEvent} onClose={handleCloseModal}>
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 400,
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
          }}
        >
          {selectedEvent && (
            <>
              <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
                {t(selectedEvent.title)}
              </Typography>
              <List>
                <ListItem>
                  <ListItemIcon>
                    <CalendarToday />
                  </ListItemIcon>
                  <ListItemText
                    primary={t('Date')}
                    secondary={moment(selectedEvent.start).format('LL')}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Schedule />
                  </ListItemIcon>
                  <ListItemText
                    primary={t('Heure')}
                    secondary={`${moment(selectedEvent.start).format('LT')} - ${moment(
                      selectedEvent.end
                    ).format('LT')}`}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <Notifications />
                  </ListItemIcon>
                  <ListItemText
                    primary={t('Rappel')}
                    secondary={t('24 heures avant')}
                  />
                </ListItem>
              </List>
              <Button onClick={handleCloseModal} variant="contained" sx={{ mt: 2 }}>
                {t('Fermer')}
              </Button>
            </>
          )}
        </Box>
      </Modal>
    </Container>
  );
};

export default CalendrierEtudiant;