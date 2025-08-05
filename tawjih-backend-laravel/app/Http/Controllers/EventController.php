<?php
namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use App\Models\Reminder;

class EventController extends Controller
{

    public function createReminder(Request $request, $eventId)
    {
        $validated = $request->validate([
            'type' => 'required|in:email,sms,push',
            'minutes_avant' => 'required|integer',
        ]);
        $reminder = Reminder::create([
            'event_id' => $eventId,
            'type' => $validated['type'],
            'minutes_avant' => $validated['minutes_avant'],
        ]);
        return response()->json($reminder, 201);
    }

    public function deleteReminder($reminderId)
    {
        $reminder = Reminder::findOrFail($reminderId);
        $reminder->delete();
        return response()->json(['message' => 'Rappel supprimé avec succès']);
    }

    // Exporter le calendrier (ICS/PDF)
    public function exportCalendar(Request $request)
    {
        // À implémenter : génération de fichier ICS ou PDF
        return response()->json(['message' => 'Export calendrier (à implémenter)']);
    }

    // Créer une deadline de candidature
    public function createApplicationDeadline(Request $request)
    {
        // À implémenter selon la logique métier
        return response()->json(['message' => 'Deadline candidature créée (à implémenter)']);
    }

    // Créer un rappel de paiement
    public function createPaymentReminder(Request $request)
    {
        // À implémenter selon la logique métier
        return response()->json(['message' => 'Rappel paiement créé (à implémenter)']);
    }

    public function index()
    {
        // Affiche tous les événements liés à l'utilisateur ou à son rôle
        $user = Auth::user();
        $query = Event::query();
        if ($user) {
            $query->where(function($q) use ($user) {
                $q->where('user_id', $user->id)
                  ->orWhereNull('user_id')
                  ->orWhere('role', $user->role ?? null);
            });
        }
        return response()->json($query->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'titre' => 'required|string|max:255',
            'description' => 'nullable|string',
            'date_debut' => 'required|date',
            'date_fin' => 'nullable|date|after_or_equal:date_debut',
            'type' => 'required|in:examen,inscription,paiement,reunion,deadline,autre',
            'priority' => 'nullable|in:low,medium,high',
            'universite_id' => 'nullable|exists:universites,id',
            'candidature_id' => 'nullable|exists:candidatures,id',
            'all_day' => 'boolean',
            'recurrent' => 'boolean',
            'recurrence_pattern' => 'nullable|in:daily,weekly,monthly,yearly',
            'reminder_minutes' => 'nullable|integer',
            'couleur' => 'nullable|string|max:20',
            'statut' => 'nullable|in:active,completed,cancelled',
        ]);
        // Correction du format de date si besoin
        if (isset($validated['date_debut'])) {
            $validated['date_debut'] = date('Y-m-d H:i:s', strtotime($validated['date_debut']));
        }
        if (isset($validated['date_fin'])) {
            $validated['date_fin'] = date('Y-m-d H:i:s', strtotime($validated['date_fin']));
        }
        $validated['user_id'] = Auth::id();
        $event = Event::create($validated);
        return response()->json($event, 201);
    }

    public function show($id)
    {
        $event = Event::findOrFail($id);
        return response()->json($event);
    }

    public function update(Request $request, $id)
    {
        $event = Event::findOrFail($id);
        Gate::authorize('update', $event);
        $validated = $request->validate([
            'titre' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'date_debut' => 'sometimes|required|date',
            'date_fin' => 'nullable|date|after_or_equal:date_debut',
            'type' => 'sometimes|required|in:examen,inscription,paiement,reunion,deadline,autre',
            'priority' => 'nullable|in:low,medium,high',
            'universite_id' => 'nullable|exists:universites,id',
            'candidature_id' => 'nullable|exists:candidatures,id',
            'all_day' => 'boolean',
            'recurrent' => 'boolean',
            'recurrence_pattern' => 'nullable|in:daily,weekly,monthly,yearly',
            'reminder_minutes' => 'nullable|integer',
            'couleur' => 'nullable|string|max:20',
            'statut' => 'nullable|in:active,completed,cancelled',
        ]);
        $event->update($validated);
        return response()->json($event);
    }

    public function destroy($id)
    {
        $event = Event::findOrFail($id);
        Gate::authorize('delete', $event);
        $event->delete();
        return response()->json(['message' => 'Event deleted']);
    }
    // ...existing code...
    // Récupérer les événements de l'utilisateur connecté
    public function myEvents(Request $request)
    {
        $user = Auth::user();
        $events = Event::where('user_id', $user->id)->get();
        if ($events->isEmpty()) {
            return response()->json([
                'message' => 'Aucun événement trouvé pour cet utilisateur.',
                'data' => []
            ], 200);
        }
        return response()->json($events);
    }

    // Récupérer les événements par type
    public function fetchByType($type)
    {
        $events = Event::where('type', $type)->get();
        return response()->json($events);
    }

    // Récupérer les événements dans une plage de dates
    public function fetchByDateRange(Request $request)
    {
        $start = $request->query('start_date');
        $end = $request->query('end_date');
        $events = Event::where('date_debut', '>=', $start)
            ->where('date_fin', '<=', $end)
            ->get();
        return response()->json($events);
    }

    // Récupérer les événements à venir (optionnel: limit)
    public function fetchUpcoming(Request $request)
    {
        $query = Event::where('date_debut', '>=', now())->orderBy('date_debut');
        if ($request->has('limit')) {
            $query->limit($request->query('limit'));
        }
        return response()->json($query->get());
    }

    // Marquer un événement comme terminé
    public function markAsCompleted($id)
    {
        $event = Event::findOrFail($id);
        $event->statut = 'completed';
        $event->save();
        return response()->json($event);
    }

    // Confirmer la participation à un événement
    public function confirmParticipation(Request $request, $id)
    {
        $user = Auth::user();
        $validated = $request->validate([
            'participe' => 'required|boolean',
        ]);
        $event = Event::findOrFail($id);
        // Ajoute ou met à jour la participation
        $event->participants()->syncWithoutDetaching([
            $user->id => ['participe' => $validated['participe']]
        ]);
        return response()->json(['message' => 'Participation enregistrée', 'participe' => $validated['participe']]);
    }
    // Relation participants sur Event
    // (à ajouter dans le modèle Event)

    // Gestion des rappels (reminders)
    public function getReminders($eventId)
    {
        $reminders = Reminder::where('event_id', $eventId)->get();
        return response()->json($reminders);
    }


    // Exporter vers iCal
    public function exportToIcal(Request $request)
    {
        $user = Auth::user();
        $events = Event::where('user_id', $user->id)->get();
        $ical = "BEGIN:VCALENDAR\r\nVERSION:2.0\r\n";
        foreach ($events as $event) {
            $ical .= "BEGIN:VEVENT\r\n";
            $ical .= "SUMMARY:" . addslashes($event->titre) . "\r\n";
            $ical .= "DESCRIPTION:" . addslashes($event->description ?? '') . "\r\n";
            $ical .= "DTSTART:" . date('Ymd\THis\Z', strtotime($event->date_debut)) . "\r\n";
            if ($event->date_fin) {
                $ical .= "DTEND:" . date('Ymd\THis\Z', strtotime($event->date_fin)) . "\r\n";
            }
            $ical .= "END:VEVENT\r\n";
        }
        $ical .= "END:VCALENDAR\r\n";
        return response($ical, 200, [
            'Content-Type' => 'text/calendar',
            'Content-Disposition' => 'attachment; filename="calendar.ics"',
        ]);
    }
}
