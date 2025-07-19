<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\BroadcastMessage;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class NewAbonnementNotification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */

    public $abonnement;
    // public $abonnementData;
    public function __construct($abonnement)
    {
        $this->abonnement = $abonnement;

        // Convert array to object if needed
        // $this->abonnement = is_array($abonnementData) 
        // ? (object)$abonnementData 
        // : $abonnementData;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database','broadcast','mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->line('The introduction to the notification.')
            ->action('Notification Action', url('/'))
            ->line('Thank you for using our application!');
    }

    public function toDatabase(object $notifiable)
    {
        return [
            'abonnement_id' =>  $this->abonnement->id ?? $this->abonnement['id'],
            'titre' => $this->abonnement->etudiant_id ?? $this->abonnement['etudiant_id'],
            // 'data' => 'new abonnement',
            // 'summary' => $this->abonnement->content, 100,
            // 'author' => $this->abonnement->author->name,
            // 'published_at' => $this->abonnement->published_at->toDateTimeString(),
            // 'url' => route('abonnements.show', $this->abonnement->slug),
            'type' => 'abonnement.published',
            'message' => 'new abonnement',

            // 'summary' => $this->abonnement->content, 100,
            // 'author' => $this->abonnement->author->name,
            // 'published_at' => $this->abonnement->published_at->toDateTimeString(),
            'url' => route('abonnements.show', $this->abonnement->slug ?? $this->abonnement['slug']),
            // 'type' => 'abonnement.published'
        ];
    }

    // public function toBroadcast($notifiable)
    // {
    //     return new BroadcastMessage([
    //         'data' => $this->toArray($notifiable),
    //         'created_at' => now(),
    //         'read_at' => null
    //     ]);
    // }
    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return $this->toDatabase($notifiable);
    }
}
