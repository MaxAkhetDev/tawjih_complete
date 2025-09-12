<?php

namespace App\Http\Controllers;

use App\Models\Message;
use App\Models\User;
use App\Mail\MessageNotification;
use App\Notifications\NewMessageNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class MessageController extends Controller
{
    /**
     * Lister tous les messages de l'utilisateur connecté
     */
    public function index(Request $request)
    {
        try {
            $user = Auth::user();
            $perPage = $request->get('per_page', 15);

            $messages = Message::query()
                ->where(function($query) use ($user) {
                    $query->where('sender_id', $user->id)
                          ->orWhere('receiver_id', $user->id)
                          ->orWhere(function($q) use ($user) {
                              // Messages broadcast où l'utilisateur est dans les destinataires
                              $q->where('type', 'broadcast')
                                ->whereJsonContains('broadcast_recipients', $user->id);
                          });
                })
                ->with(['sender:id,first_name,last_name', 'receiver:id,first_name,last_name'])
                ->orderBy('created_at', 'desc')
                ->paginate($perPage);

            return response()->json([
                'status' => true,
                'data' => $messages
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de la récupération des messages.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Envoyer un message privé
     */
    public function sendPrivate(Request $request)
    {
        try {
            $request->validate([
                'receiver_id' => 'required|exists:users,id|different:' . Auth::id(),
                'content' => 'required|string|max:1000'
            ]);

            $user = Auth::user();

            // Restriction pour les étudiants - ils ne peuvent écrire qu'aux admins, secrétaires et employés
            if ($user->hasRole('etudiant')) {
                $receiver = User::find($request->receiver_id);
                
                if (!$receiver || (!$receiver->hasRole('admin') && !$receiver->hasRole('secretaire') && !$receiver->hasRole('employee'))) {
                    return response()->json([
                        'status' => false,
                        'message' => 'Vous ne pouvez envoyer des messages qu\'aux administrateurs et conseillers.'
                    ], 403);
                }
            }

            $message = Message::create([
                'sender_id' => $user->id,
                'receiver_id' => $request->receiver_id,
                'content' => $request->input('content'),
                'type' => 'private'
            ]);

            // Recharger le message pour avoir toutes les propriétés
            $message = $message->fresh();
            
            // Charger les relations pour la réponse
            $message->load(['sender:id,first_name,last_name', 'receiver:id,first_name,last_name']);

            // Envoyer l'email de notification au destinataire
            try {
                $receiver = User::find($request->receiver_id);
                
                if ($receiver && $receiver->email) {
                    Mail::to($receiver->email)->send(new MessageNotification($message, $user, $receiver));
                    
                    // Envoyer aussi une notification dans l'application
                    $receiver->notify(new NewMessageNotification($message));
                }
            } catch (\Exception $mailException) {
                // Log l'erreur mais ne pas faire échouer l'envoi du message
                Log::error('Erreur envoi email notification: ' . $mailException->getMessage());
                Log::error('Stack trace: ' . $mailException->getTraceAsString());
            }

            return response()->json([
                'status' => true,
                'message' => 'Message envoyé avec succès.',
                'data' => $message
            ], 201);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de l\'envoi du message.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Envoyer un message broadcast à plusieurs utilisateurs
     */
    public function sendBroadcast(Request $request)
    {
        try {
            $request->validate([
                'recipients' => 'required|array|min:1',
                'recipients.*' => 'exists:users,id',
                'content' => 'required|string|max:1000'
            ]);

            $user = Auth::user();

            // Seuls les conseillers et admins peuvent faire des broadcasts
            if ($user->hasRole('etudiant')) {
                return response()->json([
                    'status' => false,
                    'message' => 'Vous n\'êtes pas autorisé à envoyer des messages broadcast.'
                ], 403);
            }

            // Filtrer les destinataires valides
            $validRecipients = User::whereIn('id', $request->recipients)
                ->select('id', 'first_name', 'last_name', 'email')
                ->get();

            if ($validRecipients->isEmpty()) {
                return response()->json([
                    'status' => false,
                    'message' => 'Aucun destinataire valide.'
                ], 400);
            }

            $message = Message::create([
                'sender_id' => $user->id,
                'receiver_id' => null,
                'content' => $request->input('content'),
                'type' => 'broadcast',
                'broadcast_recipients' => $validRecipients->pluck('id')->toArray()
            ]);

            // Charger les relations pour la réponse
            $message->load(['sender:id,first_name,last_name']);

            // Envoyer l'email de notification à tous les destinataires
            try {
                foreach ($validRecipients as $recipient) {
                    if ($recipient->email) {
                        Mail::to($recipient->email)->send(new MessageNotification($message, $user, $recipient));
                    }
                }
            } catch (\Exception $mailException) {
                // Log l'erreur mais ne pas faire échouer l'envoi du message
                \Log::warning('Erreur envoi email broadcast: ' . $mailException->getMessage());
            }

            return response()->json([
                'status' => true,
                'message' => 'Message broadcast envoyé avec succès.',
                'data' => [
                    'message' => $message,
                    'recipients_count' => $validRecipients->count(),
                    'recipients' => $validRecipients
                ]
            ], 201);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de l\'envoi du message broadcast.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Récupérer la conversation avec un utilisateur spécifique
     */
    public function getConversation(Request $request, $userId)
    {
        try {
            $user = Auth::user();
            $perPage = $request->get('per_page', 20);

            // Vérifier que l'utilisateur cible existe
            $targetUser = User::find($userId);
            if (!$targetUser) {
                return response()->json([
                    'status' => false,
                    'message' => 'Utilisateur non trouvé.'
                ], 404);
            }

            // Récupérer les messages privés entre les deux utilisateurs
            $messages = Message::privateBetween($user->id, $userId)
                ->with(['sender:id,first_name,last_name', 'receiver:id,first_name,last_name'])
                ->orderBy('created_at', 'desc')
                ->paginate($perPage);

            return response()->json([
                'status' => true,
                'data' => $messages,
                'conversation_with' => [
                    'id' => $targetUser->id,
                    'first_name' => $targetUser->first_name,
                    'last_name' => $targetUser->last_name,
                    'email' => $targetUser->email,
                    'profile_picture' => $targetUser->profile_picture
                ]
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de la récupération de la conversation.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Marquer les messages comme lus
     */
    public function markAsRead(Request $request)
    {
        try {
            $request->validate([
                'message_ids' => 'required|array',
                'message_ids.*' => 'exists:messages,id'
            ]);

            $user = Auth::user();

            // Marquer uniquement les messages que l'utilisateur peut voir
            $updatedCount = 0;
            foreach ($request->input('message_ids') as $messageId) {
                $message = Message::find($messageId);
                if ($message && $message->canBeViewedBy($user->id) && !$message->is_read) {
                    $message->markAsRead();
                    $updatedCount++;
                }
            }

            return response()->json([
                'status' => true,
                'message' => "$updatedCount message(s) marqué(s) comme lu(s).",
                'updated_count' => $updatedCount
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors du marquage des messages.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Compter les messages non lus
     */
    public function getUnreadCount()
    {
        try {
            $user = Auth::user();

            $count = Message::receivedBy($user->id)
                ->unread()
                ->count();

            return response()->json([
                'status' => true,
                'unread_count' => $count
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors du comptage des messages non lus.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Lister tous les utilisateurs avec qui on a eu une conversation
     */
    public function getContacts()
    {
        try {
            $user = Auth::user();

            // Pour les étudiants, retourner uniquement leur conseiller
            if ($user->hasRole('etudiant')) {
                $etudiant = \App\Models\Etudiant::where('email', $user->email)->first();
                
                if (!$etudiant || !$etudiant->conseiller_id) {
                    return response()->json([
                        'status' => true,
                        'contacts' => [],
                        'message' => 'Aucun conseiller assigné.'
                    ]);
                }

                $conseiller = User::find($etudiant->conseiller_id);
                
                if (!$conseiller) {
                    return response()->json([
                        'status' => true,
                        'contacts' => [],
                        'message' => 'Conseiller non trouvé.'
                    ]);
                }

                // Compter les messages non lus du conseiller
                $unreadCount = Message::where('sender_id', $conseiller->id)
                    ->where('receiver_id', $user->id)
                    ->where('type', 'private')
                    ->unread()
                    ->count();

                // Dernier message échangé
                $lastMessage = Message::privateBetween($user->id, $conseiller->id)
                    ->orderBy('created_at', 'desc')
                    ->first();

                return response()->json([
                    'status' => true,
                    'contacts' => [
                        [
                            'id' => $conseiller->id,
                            'first_name' => $conseiller->first_name,
                            'last_name' => $conseiller->last_name,
                            'email' => $conseiller->email,
                            'profile_picture' => $conseiller->profile_picture,
                            'role' => $conseiller->getRoleNames()->first(),
                            'unread_count' => $unreadCount,
                            'last_message' => $lastMessage ? [
                                'content' => $lastMessage->content,
                                'created_at' => $lastMessage->created_at,
                                'is_sent_by_me' => $lastMessage->sender_id == $user->id
                            ] : null
                        ]
                    ]
                ]);
            }

            // Pour les autres rôles (conseillers, admins), retourner tous les contacts
            $contacts = User::whereIn('id', function($query) use ($user) {
                $query->select('sender_id')
                      ->from('messages')
                      ->where('receiver_id', $user->id)
                      ->where('type', 'private');
            })
            ->orWhereIn('id', function($query) use ($user) {
                $query->select('receiver_id')
                      ->from('messages')
                      ->where('sender_id', $user->id)
                      ->where('type', 'private');
            })
            ->select('id', 'first_name', 'last_name', 'email', 'profile_picture')
            ->get()
            ->map(function($contact) use ($user) {
                // Compter les messages non lus de ce contact
                $unreadCount = Message::where('sender_id', $contact->id)
                    ->where('receiver_id', $user->id)
                    ->where('type', 'private')
                    ->unread()
                    ->count();

                // Dernier message échangé
                $lastMessage = Message::privateBetween($user->id, $contact->id)
                    ->orderBy('created_at', 'desc')
                    ->first();

                return [
                    'id' => $contact->id,
                    'first_name' => $contact->first_name,
                    'last_name' => $contact->last_name,
                    'email' => $contact->email,
                    'profile_picture' => $contact->profile_picture,
                    'role' => $contact->getRoleNames()->first(),
                    'unread_count' => $unreadCount,
                    'last_message' => $lastMessage ? [
                        'content' => $lastMessage->content,
                        'created_at' => $lastMessage->created_at,
                        'is_sent_by_me' => $lastMessage->sender_id == $user->id
                    ] : null
                ];
            });

            return response()->json([
                'status' => true,
                'contacts' => $contacts
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de la récupération des contacts.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Obtenir les informations du conseiller pour un étudiant
     */
    public function getMyCounselor()
    {
        try {
            $user = Auth::user();

            // Vérifier que l'utilisateur a le rôle étudiant
            if (!$user->hasRole('etudiant')) {
                return response()->json([
                    'status' => false,
                    'message' => 'Cette fonction est réservée aux étudiants.'
                ], 403);
            }

            // Récupérer l'étudiant
            $etudiant = \App\Models\Etudiant::where('email', $user->email)->first();
            
            if (!$etudiant) {
                return response()->json([
                    'status' => false,
                    'message' => 'Profil étudiant non trouvé.'
                ], 404);
            }

            if (!$etudiant->conseiller_id) {
                return response()->json([
                    'status' => true,
                    'conseiller' => null,
                    'message' => 'Aucun conseiller assigné.'
                ]);
            }

            // Récupérer le conseiller
            $conseiller = User::find($etudiant->conseiller_id);
            
            if (!$conseiller) {
                return response()->json([
                    'status' => false,
                    'message' => 'Conseiller non trouvé.'
                ], 404);
            }

            // Compter les messages non lus du conseiller
            $unreadCount = Message::where('sender_id', $conseiller->id)
                ->where('receiver_id', $user->id)
                ->where('type', 'private')
                ->unread()
                ->count();

            // Dernier message échangé
            $lastMessage = Message::privateBetween($user->id, $conseiller->id)
                ->orderBy('created_at', 'desc')
                ->first();

            return response()->json([
                'status' => true,
                'conseiller' => [
                    'id' => $conseiller->id,
                    'first_name' => $conseiller->first_name,
                    'last_name' => $conseiller->last_name,
                    'email' => $conseiller->email,
                    'profile_picture' => $conseiller->profile_picture,
                    'role' => $conseiller->getRoleNames()->first(),
                    'unread_messages_count' => $unreadCount,
                    'last_message' => $lastMessage ? [
                        'content' => $lastMessage->content,
                        'created_at' => $lastMessage->created_at,
                        'is_sent_by_me' => $lastMessage->sender_id == $user->id
                    ] : null,
                    'can_message' => true // Les étudiants peuvent toujours envoyer des messages à leur conseiller
                ]
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de la récupération des informations du conseiller.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Lister les utilisateurs disponibles pour démarrer une conversation
     */
    public function getAvailableUsers()
    {
        try {
            $user = Auth::user();

            if ($user->hasRole('etudiant')) {
                // Pour les étudiants : retourner TOUS les conseillers (secretaire + employee)
                $conseillers = User::whereHas('roles', function($query) {
                    $query->whereIn('name', ['secretaire', 'employee','admin']);
                })
                    ->select('id', 'first_name', 'last_name', 'email', 'profile_picture')
                    ->get()
                    ->map(function($conseiller) {
                        return [
                            'id' => $conseiller->id,
                            'first_name' => $conseiller->first_name,
                            'last_name' => $conseiller->last_name,
                            'email' => $conseiller->email,
                            'profile_picture' => $conseiller->profile_picture,
                            'role' => $conseiller->getRoleNames()->first() // Retourne le vrai rôle
                        ];
                    });

                return response()->json([
                    'status' => true,
                    'users' => $conseillers
                ]);
            }

            // Pour les conseillers/admins : retourner tous les étudiants
            $etudiants = User::role('etudiant')
                ->select('id', 'first_name', 'last_name', 'email', 'profile_picture')
                ->get()
                ->map(function($etudiant) {
                    return [
                        'id' => $etudiant->id,
                        'first_name' => $etudiant->first_name,
                        'last_name' => $etudiant->last_name,
                        'email' => $etudiant->email,
                        'profile_picture' => $etudiant->profile_picture,
                        'role' => 'etudiant'
                    ];
                });

            return response()->json([
                'status' => true,
                'users' => $etudiants
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de la récupération des utilisateurs.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Supprimer un message
     */
    public function destroy($id)
    {
        try {
            $user = Auth::user();
            $message = Message::find($id);

            if (!$message) {
                return response()->json([
                    'status' => false,
                    'message' => 'Message non trouvé.'
                ], 404);
            }

            // Seul l'expéditeur peut supprimer son message
            if ($message->sender_id !== $user->id) {
                return response()->json([
                    'status' => false,
                    'message' => 'Vous ne pouvez supprimer que vos propres messages.'
                ], 403);
            }

            $message->delete();

            return response()->json([
                'status' => true,
                'message' => 'Message supprimé avec succès.'
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de la suppression du message.',
                'error' => $th->getMessage()
            ], 500);
        }
    }
}
