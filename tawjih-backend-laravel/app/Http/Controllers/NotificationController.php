<?php

namespace App\Http\Controllers;

use App\Models\Notification as ModelsNotification;
use App\Models\User;
use App\Notifications\CustomNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();
        $perPage = $request->get('per_page', 15);
        $perPage = min(max($perPage, 5), 50); // Entre 5 et 50
        
        $query = $user->notifications()->latest();
        
        // Filtrage par type si spécifié
        if ($request->has('type')) {
            $type = $request->get('type');
            $query->where('type', 'like', "%{$type}%");
        }
        
        // Filtrage par statut de lecture
        if ($request->has('read_status')) {
            $readStatus = $request->get('read_status');
            if ($readStatus === 'unread') {
                $query->whereNull('read_at');
            } elseif ($readStatus === 'read') {
                $query->whereNotNull('read_at');
            }
        }
        
        $notifications = $query->paginate($perPage);
        
        return response()->json([
            'notifications' => $notifications->items(),
            'unread_count' => $user->unreadNotifications->count(),
            'pagination' => [
                'current_page' => $notifications->currentPage(),
                'last_page' => $notifications->lastPage(),
                'per_page' => $notifications->perPage(),
                'total' => $notifications->total(),
                'has_more_pages' => $notifications->hasMorePages()
            ]
        ]);
    }

    public function markAsRead(Request $request, $id)
    {
        $notification = $request->user()->notifications()->where('id', $id)->first();
        
        if (!$notification) {
            return response()->json(['error' => 'Notification not found'], 404);
        }
        
        if ($notification->read_at) {
            return response()->json(['message' => 'Notification already read'], 200);
        }
        
        $notification->markAsRead();
        return response()->json(['success' => true]);
    }
    public function markAllAsRead(Request $request)
    {
        $request->user()->unreadNotifications->markAsRead();
        return response()->json(['success' => true]);
    }

    public function getUnreadCount(Request $request)
    {
        return response()->json([
            'unread_count' => $request->user()->unreadNotifications->count()
        ]);
    }

    public function getUnread(Request $request)
    {
        return response()->json([
            'notifications' => $request->user()->unreadNotifications()->latest()->get()
        ]);
    }

    public function destroy(Request $request, $id)
    {
        $notification = $request->user()->notifications()->where('id', $id)->first();
        
        if ($notification) {
            $notification->delete();
            return response()->json(['success' => true]);
        }
        
        return response()->json(['error' => 'Notification not found'], 404);
    }

    /**
     * Créer et envoyer une notification à des utilisateurs spécifiques
     */
    public function create(Request $request)
    {
        $request->validate([
            'type' => 'required|string|in:admin_action,new_message,subscription,profile_reminder,custom',
            'title' => 'required|string|max:255',
            'message' => 'required|string',
            'recipients' => 'required|array|min:1',
            'recipients.*' => 'exists:users,id',
            'data' => 'nullable|array',
            'icon' => 'nullable|string|max:50',
            'color' => 'nullable|string|max:20'
        ]);

        $sender = $request->user();
        $recipients = User::whereIn('id', $request->recipients)->get();
        
        if ($recipients->isEmpty()) {
            return response()->json(['error' => 'No valid recipients found'], 404);
        }

        // Envoyer à chaque destinataire
        $sentCount = 0;
        foreach ($recipients as $recipient) {
            try {
                $notification = new CustomNotification(
                    $request->type,
                    $request->title,
                    $request->message,
                    $sender,
                    $request->data ?? [],
                    $request->icon ?? $this->getDefaultIcon($request->type),
                    $request->color ?? $this->getDefaultColor($request->type)
                );
                
                $recipient->notify($notification);
                $sentCount++;
            } catch (\Exception $e) {
                \Log::error('Erreur envoi notification', [
                    'recipient_id' => $recipient->id,
                    'error' => $e->getMessage()
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => "Notification envoyée à {$sentCount} utilisateur(s)",
            'sent_count' => $sentCount,
            'total_recipients' => $recipients->count()
        ]);
    }

    /**
     * Envoyer une notification à tous les utilisateurs d'un rôle
     */
    public function sendToRole(Request $request)
    {
        $request->validate([
            'role' => 'required|string|exists:roles,name',
            'type' => 'required|string|in:admin_action,new_message,subscription,profile_reminder,custom',
            'title' => 'required|string|max:255',
            'message' => 'required|string',
            'data' => 'nullable|array',
            'icon' => 'nullable|string|max:50',
            'color' => 'nullable|string|max:20'
        ]);

        $sender = $request->user();
        $recipients = User::role($request->role)->get();
        
        if ($recipients->isEmpty()) {
            return response()->json(['error' => "No users found with role '{$request->role}'"], 404);
        }

        // Envoyer à chaque utilisateur du rôle
        $sentCount = 0;
        foreach ($recipients as $recipient) {
            // Ne pas s'envoyer à soi-même sauf si explicitement demandé
            if ($recipient->id === $sender->id && !$request->include_self) {
                continue;
            }

            try {
                $notification = new CustomNotification(
                    $request->type,
                    $request->title,
                    $request->message,
                    $sender,
                    $request->data ?? [],
                    $request->icon ?? $this->getDefaultIcon($request->type),
                    $request->color ?? $this->getDefaultColor($request->type)
                );
                
                $recipient->notify($notification);
                $sentCount++;
            } catch (\Exception $e) {
                \Log::error('Erreur envoi notification par rôle', [
                    'recipient_id' => $recipient->id,
                    'role' => $request->role,
                    'error' => $e->getMessage()
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => "Notification envoyée à {$sentCount} utilisateur(s) avec le rôle '{$request->role}'",
            'sent_count' => $sentCount,
            'total_recipients' => $recipients->count(),
            'role' => $request->role
        ]);
    }

    /**
     * Obtenir les utilisateurs disponibles pour l'envoi de notifications
     */
    public function getRecipients(Request $request)
    {
        $users = User::with('roles')->get()->map(function($user) {
            return [
                'id' => $user->id,
                'name' => "{$user->first_name} {$user->last_name}",
                'email' => $user->email,
                'roles' => $user->roles->pluck('name')
            ];
        });

        $roles = \Spatie\Permission\Models\Role::all()->map(function($role) {
            return [
                'name' => $role->name,
                'users_count' => User::role($role->name)->count()
            ];
        });

        return response()->json([
            'users' => $users,
            'roles' => $roles
        ]);
    }

    /**
     * Icônes par défaut selon le type
     */
    private function getDefaultIcon($type)
    {
        return match($type) {
            'admin_action' => 'settings',
            'new_message' => 'message',
            'subscription' => 'credit-card',
            'profile_reminder' => 'user',
            default => 'bell'
        };
    }

    /**
     * Couleurs par défaut selon le type
     */
    private function getDefaultColor($type)
    {
        return match($type) {
            'admin_action' => 'blue',
            'new_message' => 'green',
            'subscription' => 'purple',
            'profile_reminder' => 'orange',
            default => 'gray'
        };
    }
}
