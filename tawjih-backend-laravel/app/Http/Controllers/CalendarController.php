<?php
namespace App\Http\Controllers;

use App\Models\Calendar;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;

class CalendarController extends Controller
{
    public function index()
    {
        // Affiche tous les événements liés à l'utilisateur ou à son rôle
        $user = Auth::user();
        $query = Calendar::query();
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
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_datetime' => 'required|date',
            'end_datetime' => 'nullable|date|after_or_equal:start_datetime',
            'role' => 'nullable|string',
            'reminder_type' => 'nullable|string',
        ]);
        $validated['user_id'] = Auth::id();
        $event = Calendar::create($validated);
        return response()->json($event, 201);
    }

    public function show($id)
    {
        $event = Calendar::findOrFail($id);
        return response()->json($event);
    }

    public function update(Request $request, $id)
    {
        $event = Calendar::findOrFail($id);
        Gate::authorize('update', $event);
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'start_datetime' => 'sometimes|required|date',
            'end_datetime' => 'nullable|date|after_or_equal:start_datetime',
            'role' => 'nullable|string',
            'reminder_type' => 'nullable|string',
        ]);
        $event->update($validated);
        return response()->json($event);
    }

    public function destroy($id)
    {
        $event = Calendar::findOrFail($id);
        Gate::authorize('delete', $event);
        $event->delete();
        return response()->json(['message' => 'Event deleted']);
    }
}
