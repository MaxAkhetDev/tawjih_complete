<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\User;

class AdminActionNotification extends Notification
{
    use Queueable;

    protected $action;
    protected $actor;
    protected $target;
    protected $details;

    /**
     * Create a new notification instance.
     */
    public function __construct($action, User $actor, $target = null, $details = [])
    {
        $this->action = $action;
        $this->actor = $actor;
        $this->target = $target;
        $this->details = $details;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'admin_action',
            'title' => $this->getActionTitle(),
            'message' => $this->getActionMessage(),
            'icon' => $this->getActionIcon(),
            'color' => $this->getActionColor(),
            'data' => [
                'action' => $this->action,
                'actor_name' => $this->actor->nom . ' ' . $this->actor->prenom,
                'timestamp' => now()->format('Y-m-d H:i:s'),
                'description' => $this->details['description'] ?? null
            ]
        ];
    }

    private function getActionTitle(): string
    {
        $actionTitles = [
            'document_validated' => 'Document Validé',
            'document_rejected' => 'Document Rejeté',
            'student_assigned' => 'Étudiant Assigné',
            'student_unassigned' => 'Étudiant Désassigné',
            'offer_created' => 'Offre Créée',
            'offer_updated' => 'Offre Modifiée',
            'offer_deleted' => 'Offre Supprimée',
            'subscription_approved' => 'Abonnement Approuvé',
            'subscription_rejected' => 'Abonnement Rejeté',
            'user_role_changed' => 'Rôle Utilisateur Modifié',
            'user_status_changed' => 'Statut Utilisateur Modifié',
            'grade_assigned' => 'Note Attribuée',
            'test_created' => 'Test Créé',
            'event_scheduled' => 'Événement Programmé',
            'bulk_action' => 'Action en Masse',
            'data_export' => 'Export de Données',
            'data_import' => 'Import de Données',
            'system_config_changed' => 'Configuration Système Modifiée'
        ];

        return $actionTitles[$this->action] ?? 'Action Effectuée';
    }

    private function getActionMessage(): string
    {
        $actorName = $this->actor->nom . ' ' . $this->actor->prenom;
        $role = $this->actor->getRoleNames()->first();
        
        $messages = [
            'document_validated' => "{$actorName} ({$role}) a validé un document",
            'document_rejected' => "{$actorName} ({$role}) a rejeté un document",
            'student_assigned' => "{$actorName} ({$role}) a assigné un étudiant",
            'student_unassigned' => "{$actorName} ({$role}) a désassigné un étudiant",
            'offer_created' => "{$actorName} ({$role}) a créé une nouvelle offre",
            'offer_updated' => "{$actorName} ({$role}) a modifié une offre",
            'offer_deleted' => "{$actorName} ({$role}) a supprimé une offre",
            'subscription_approved' => "{$actorName} ({$role}) a approuvé un abonnement",
            'subscription_rejected' => "{$actorName} ({$role}) a rejeté un abonnement",
            'user_role_changed' => "{$actorName} ({$role}) a modifié le rôle d'un utilisateur",
            'user_status_changed' => "{$actorName} ({$role}) a modifié le statut d'un utilisateur",
            'grade_assigned' => "{$actorName} ({$role}) a attribué une note",
            'test_created' => "{$actorName} ({$role}) a créé un nouveau test",
            'event_scheduled' => "{$actorName} ({$role}) a programmé un événement",
            'bulk_action' => "{$actorName} ({$role}) a effectué une action en masse",
            'data_export' => "{$actorName} ({$role}) a exporté des données",
            'data_import' => "{$actorName} ({$role}) a importé des données",
            'system_config_changed' => "{$actorName} ({$role}) a modifié la configuration système"
        ];

        $baseMessage = $messages[$this->action] ?? "{$actorName} ({$role}) a effectué une action";
        
        // Ajouter des détails si disponibles
        if (!empty($this->details['description'])) {
            $baseMessage .= ': ' . $this->details['description'];
        }

        return $baseMessage;
    }

    private function getActionIcon(): string
    {
        $icons = [
            'document_validated' => '✅',
            'document_rejected' => '❌',
            'student_assigned' => '👥',
            'student_unassigned' => '👤',
            'offer_created' => '📝',
            'offer_updated' => '✏️',
            'offer_deleted' => '🗑️',
            'subscription_approved' => '💳',
            'subscription_rejected' => '🚫',
            'user_role_changed' => '🔑',
            'user_status_changed' => '🔄',
            'grade_assigned' => '📊',
            'test_created' => '📋',
            'event_scheduled' => '📅',
            'bulk_action' => '⚡',
            'data_export' => '📤',
            'data_import' => '📥',
            'system_config_changed' => '⚙️'
        ];

        return $icons[$this->action] ?? '🔔';
    }

    private function getActionColor(): string
    {
        $colors = [
            'document_validated' => '#28a745',    // Vert
            'document_rejected' => '#dc3545',     // Rouge
            'student_assigned' => '#007bff',      // Bleu
            'student_unassigned' => '#6c757d',    // Gris
            'offer_created' => '#28a745',         // Vert
            'offer_updated' => '#ffc107',         // Jaune
            'offer_deleted' => '#dc3545',         // Rouge
            'subscription_approved' => '#28a745', // Vert
            'subscription_rejected' => '#dc3545', // Rouge
            'user_role_changed' => '#ff6b35',     // Orange
            'user_status_changed' => '#17a2b8',   // Cyan
            'grade_assigned' => '#6f42c1',        // Violet
            'test_created' => '#20c997',          // Teal
            'event_scheduled' => '#fd7e14',       // Orange
            'bulk_action' => '#e83e8c',           // Rose
            'data_export' => '#6c757d',           // Gris
            'data_import' => '#6c757d',           // Gris
            'system_config_changed' => '#dc3545' // Rouge
        ];

        return $colors[$this->action] ?? '#6c757d';
    }

    private function getActionUrl(): string
    {
        $baseUrls = [
            'document_validated' => '/admin/documents',
            'document_rejected' => '/admin/documents',
            'student_assigned' => '/admin/students',
            'student_unassigned' => '/admin/students',
            'offer_created' => '/admin/offers',
            'offer_updated' => '/admin/offers',
            'offer_deleted' => '/admin/offers',
            'subscription_approved' => '/admin/subscriptions',
            'subscription_rejected' => '/admin/subscriptions',
            'user_role_changed' => '/admin/users',
            'user_status_changed' => '/admin/users',
            'grade_assigned' => '/admin/grades',
            'test_created' => '/admin/tests',
            'event_scheduled' => '/admin/events',
            'bulk_action' => '/admin/logs',
            'data_export' => '/admin/exports',
            'data_import' => '/admin/imports',
            'system_config_changed' => '/admin/settings'
        ];

        $baseUrl = $baseUrls[$this->action] ?? '/admin/dashboard';
        
        // Ajouter l'ID de la cible si disponible
        if ($this->target && isset($this->target->id)) {
            $baseUrl .= '/' . $this->target->id;
        }

        return $baseUrl;
    }

    private function getActionPriority(): string
    {
        $highPriorityActions = [
            'document_rejected',
            'subscription_rejected', 
            'user_role_changed',
            'system_config_changed',
            'bulk_action'
        ];

        $mediumPriorityActions = [
            'document_validated',
            'subscription_approved',
            'offer_deleted',
            'user_status_changed'
        ];

        if (in_array($this->action, $highPriorityActions)) {
            return 'high';
        } elseif (in_array($this->action, $mediumPriorityActions)) {
            return 'medium';
        }

        return 'low';
    }
}
