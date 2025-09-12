<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;
use App\Models\User;
use App\Models\Etudiant;

class ConseillerAssignedNotification extends Notification
{
    use Queueable;

    private $etudiant;
    private $assigner;
    private $assignationDetails;

    public function __construct(Etudiant $etudiant, User $assigner, array $details = [])
    {
        $this->etudiant = $etudiant;
        $this->assigner = $assigner;
        $this->assignationDetails = $details;
    }

    /**
     * Get the notification's delivery channels.
     */
    public function via($notifiable): array
    {
        return ['database', 'mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail($notifiable): MailMessage
    {
        $studentName = "{$this->etudiant->nom} {$this->etudiant->prenom}";
        $assignerName = "{$this->assigner->first_name} {$this->assigner->last_name}";
        
        return (new MailMessage)
            ->subject("Nouvel étudiant assigné : {$studentName}")
            ->greeting("Bonjour {$notifiable->first_name},")
            ->line("Vous avez été assigné(e) comme conseiller pour un nouvel étudiant.")
            ->line("**Étudiant :** {$studentName}")
            ->line("**Email :** {$this->etudiant->email}")
            ->line("**Assigné par :** {$assignerName}")
            ->line("**Date d'assignation :** " . now()->format('d/m/Y H:i'))
            ->action('Voir le profil étudiant', url("/etudiants/{$this->etudiant->id}"))
            ->line('Vous pouvez maintenant suivre et conseiller cet étudiant.')
            ->line('Merci d\'utiliser notre plateforme !');
    }

    /**
     * Get the array representation of the notification.
     */
    public function toArray($notifiable): array
    {
        return [
            'type' => 'conseiller_assigned',
            'title' => 'Nouvel étudiant assigné',
            'message' => "Vous avez été assigné(e) comme conseiller pour {$this->etudiant->nom} {$this->etudiant->prenom}",
            'icon' => 'user-plus',
            'color' => 'blue',
            'data' => [
                'etudiant_id' => $this->etudiant->id,
                'etudiant_nom' => "{$this->etudiant->nom} {$this->etudiant->prenom}",
                'assigned_by' => "{$this->assigner->first_name} {$this->assigner->last_name}",
                'date_assignation' => now()->format('Y-m-d H:i:s')
            ]
        ];
    }
}
