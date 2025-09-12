<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;
use App\Models\User;

class CustomNotification extends Notification
{
    use Queueable;

    private $notificationType;
    private $title;
    private $message;
    private $data;
    private $icon;
    private $color;
    private $sender;

    public function __construct(
        string $type,
        string $title, 
        string $message,
        User $sender,
        array $data = [],
        string $icon = 'bell',
        string $color = 'blue'
    ) {
        $this->notificationType = $type;
        $this->title = $title;
        $this->message = $message;
        $this->sender = $sender;
        $this->data = $data;
        $this->icon = $icon;
        $this->color = $color;
    }

    /**
     * Get the notification's delivery channels.
     */
    public function via($notifiable): array
    {
        return ['database'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject($this->title)
            ->greeting("Bonjour {$notifiable->first_name},")
            ->line($this->message)
            ->line("Envoyé par: {$this->sender->first_name} {$this->sender->last_name}")
            ->action('Voir les notifications', url('/notifications'))
            ->line('Merci d\'utiliser notre plateforme !');
    }

    /**
     * Get the array representation of the notification.
     */
    public function toArray($notifiable): array
    {
        return [
            'type' => $this->notificationType,
            'title' => $this->title,
            'message' => $this->message,
            'icon' => $this->icon,
            'color' => $this->color,
            'data' => [
                'sender_name' => "{$this->sender->first_name} {$this->sender->last_name}",
                'timestamp' => now()->format('Y-m-d H:i:s')
            ]
        ];
    }
}
