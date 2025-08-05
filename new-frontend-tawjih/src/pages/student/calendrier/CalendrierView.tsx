
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch } from '../../../store/store';
import { RootState } from '../../../store/store';
import { Calendar, ChevronLeft, ChevronRight, Plus, Clock, MapPin } from 'lucide-react';
import { fetchEvents,fetchUserEvents, createEvent, updateEvent, setSelectedDate } from '../../../store/slices/eventSlice';
import type { Event as EventType } from '../../../services/eventApi';

const CalendrierView = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const { dbEvents: events, selectedDate } = useSelector((state: RootState) => state.event);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // month, week, day
  const [showEventForm, setShowEventForm] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [formValues, setFormValues] = useState({
    titre: '',
    description: '',
    date: '',
    time: '',
  });
  // Handle form input changes
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submit
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);
    try {
      // Compose ISO date string
      const date_debut = formValues.date && formValues.time
        ? new Date(`${formValues.date}T${formValues.time}`).toISOString()
        : '';
      if (!formValues.titre || !date_debut) {
        setFormError('Titre et date/heure sont obligatoires');
        setFormLoading(false);
        return;
      }
      await dispatch(createEvent({
        titre: formValues.titre,
        description: formValues.description,
        date_debut,
        statut: 'active',
        type: 'autre',
        all_day: false,
        recurrent: false,
        couleur: '#2563eb',
        priority: 'medium',
      }) as any);
      setShowEventForm(false);
      setFormValues({ titre: '', description: '', date: '', time: '' });
      dispatch(fetchUserEvents());
    } catch (err: any) {
      setFormError('Erreur lors de la création de l\'événement');
    } finally {
      setFormLoading(false);
    }
  };

  useEffect(() => {
    dispatch(fetchUserEvents());
  }, [dispatch]);

  useEffect(() => {
    console.log("events1", events);
  }, [dispatch]);

  // Get days in month
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];
    // Add empty cells for days before month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    // Add days of month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    return days;
  };

  // Get events for a specific date
  const getEventsForDate = (date: Date) => {
    if (!date || !Array.isArray(events)) return [];
    return events.filter(event => {
      const eventDate = new Date(event.date_debut);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  // Navigation functions
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const formatMonthYear = (date:Date) => {
    return date.toLocaleDateString('fr-FR', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const isToday = (date:Date) => {
    const today = new Date();
    return date && date.toDateString() === today.toDateString();
  };

  const isSelected = (date:Date) => {
    return date && selectedDate && date.toDateString() === new Date(selectedDate).toDateString();
  };

  const handleDateClick = (date: Date) => {
    if (date) {
      // Use local date string to avoid timezone offset issues
      const localDateString = date.toLocaleDateString('fr-CA'); // format: YYYY-MM-DD
      dispatch(setSelectedDate(localDateString));
    }
  };

  // Utilise le type EventType du backend

  const EventCard: React.FC<{ event: EventType }> = ({ event }) => (
    <div className={`text-xs p-1 mb-1 rounded cursor-pointer ${
      event.statut === 'active' ? 'bg-blue-100 text-blue-800 border-l-2 border-blue-500' :
      event.statut === 'completed' ? 'bg-green-100 text-green-800 border-l-2 border-green-500' :
      event.statut === 'cancelled' ? 'bg-gray-100 text-gray-800 border-l-2 border-gray-500' :
      'bg-gray-100 text-gray-800 border-l-2 border-gray-500'
    }`}>
      <div className="font-medium truncate">{event.titre}</div>
      <div className="flex items-center text-xs opacity-75">
        <Clock className="h-3 w-3 mr-1" />
        {new Date(event.date_debut).toLocaleTimeString('fr-FR', { 
          hour: '2-digit', 
          minute: '2-digit' 
        })}
      </div>
    </div>
  );

  const selectedDateEvents = selectedDate ? getEventsForDate(new Date(selectedDate)) : [];

  return (
    <div>
      {/* Modal for creating a new event */}
      {showEventForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
              onClick={() => setShowEventForm(false)}
              aria-label="Fermer"
            >
              ×
            </button>
            <h2 className="text-lg font-semibold mb-4">Créer un nouvel événement</h2>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Titre *</label>
                <input
                  type="text"
                  name="titre"
                  value={formValues.titre}
                  onChange={handleFormChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  name="description"
                  value={formValues.description}
                  onChange={handleFormChange}
                  className="w-full border border-gray-300 rounded px-3 py-2"
                  rows={2}
                />
              </div>
              <div className="flex space-x-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formValues.date}
                    onChange={handleFormChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">Heure *</label>
                  <input
                    type="time"
                    name="time"
                    value={formValues.time}
                    onChange={handleFormChange}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    required
                  />
                </div>
              </div>
              {/* Lieu supprimé car non supporté par le backend */}
              {formError && <div className="text-red-600 text-sm">{formError}</div>}
              <button
                type="submit"
                className="w-full bg-primary text-white py-2 rounded hover:bg-primary-700 transition-colors disabled:opacity-60"
                disabled={formLoading}
              >
                {formLoading ? 'Création...' : 'Créer'}
              </button>
            </form>
          </div>
        </div>
      )}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Calendar className="h-6 w-6 mr-2" />
            Calendrier
          </h1>
          <p className="text-gray-600">Gérez vos événements et rendez-vous</p>
        </div>
        <button
          onClick={() => setShowEventForm(true)}
          className="flex items-center px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-600 transition-colors"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouvel événement
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Calendar Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 capitalize">
                  {formatMonthYear(currentDate)}
                </h2>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={goToToday}
                    className="px-3 py-1 text-sm text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    Aujourd'hui
                  </button>
                  <button
                    onClick={goToPreviousMonth}
                    className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    onClick={goToNextMonth}
                    className="p-1 hover:bg-gray-100 rounded-md transition-colors"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="p-4">
              {/* Days of week */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'].map((day) => (
                  <div key={day} className="p-2 text-center text-sm font-medium text-gray-500">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7 gap-1">
                {getDaysInMonth(currentDate).map((date, index) => (
                  <div
                    key={index}
                    onClick={() => date && handleDateClick(date)}
                    className={`min-h-[100px] p-1 border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                      date ? 'bg-white' : 'bg-gray-50'
                    } ${
                      date && isToday(date) ? 'bg-blue-50 border-blue-200' : ''
                    } ${
                      date && isSelected(date) ? 'ring-2 ring-primary' : ''
                    }`}
                  >
                    {date && (
                      <>
                        <div className={`text-sm font-medium mb-1 ${
                          isToday(date) ? 'text-blue-600' : 'text-gray-900'
                        }`}>
                          {date.getDate()}
                        </div>
                        <div className="space-y-1">
                          {getEventsForDate(date).slice(0, 2).map((event: EventType) => (
                            <EventCard key={event.id} event={event} />
                          ))}
                          {getEventsForDate(date).length > 2 && (
                            <div className="text-xs text-gray-500">
                              +{getEventsForDate(date).length - 2} autres
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Selected Date Events */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {selectedDate 
                ? new Date(selectedDate).toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    day: 'numeric', 
                    month: 'long' 
                  })
                : "Sélectionnez une date"
              }
            </h3>
            
            {selectedDateEvents.length > 0 ? (
              <div className="space-y-3">
                {selectedDateEvents.map((event: EventType) => (
                  <div key={event.id} className="p-3 border border-gray-200 rounded-md">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900">{event.titre}</h4>
                        <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                        <div className="flex items-center text-xs text-gray-500 mt-2">
                          <Clock className="h-3 w-3 mr-1" />
                          {new Date(event.date_debut).toLocaleTimeString('fr-FR', { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                          {/* Lieu supprimé car non supporté par le backend */}
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        event.statut === 'active' ? 'bg-blue-100 text-blue-800' :
                        event.statut === 'completed' ? 'bg-green-100 text-green-800' :
                        event.statut === 'cancelled' ? 'bg-gray-100 text-gray-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {event.statut === 'active' ? 'Actif' : event.statut === 'completed' ? 'Terminé' : event.statut === 'cancelled' ? 'Annulé' : event.statut}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">Aucun événement pour cette date</p>
            )}
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Événements à venir
            </h3>
            
            <div className="space-y-3">
              {(Array.isArray(events) ? events : [])
                .filter((event: EventType) => new Date(event.date_debut || event.date_debut) > new Date())
                .slice(0, 5)
                .map((event: EventType) => (
                  <div key={event.id} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{event.titre}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(event.date_debut || event.date_debut).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendrierView;