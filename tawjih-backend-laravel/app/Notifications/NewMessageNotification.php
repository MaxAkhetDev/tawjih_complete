<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\Message;

class NewMessageNotification extends Notification
{
    use Queueable;

    protected $message;

    /**
     * Create a new notification instance.
     */
    public function __construct(Message $message)
    {
        $this->message = $message;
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
            'type' => 'new_message',
            'title' => 'Nouveau Message',
            'message' => 'Vous avez reçu un nouveau message de ' . $this->message->sender->nom . ' ' . $this->message->sender->prenom,
            'icon' => '💬',
            'color' => '#2196f3',
            'data' => [
                'message_id' => $this->message->id,
                'sender_id' => $this->message->sender_id,
                'sender_name' => $this->message->sender->nom . ' ' . $this->message->sender->prenom,
                'subject' => $this->message->objet,
                'action_url' => '/messages/' . $this->message->id,
                'created_at' => $this->message->created_at->toISOString()
            ]
        ];
    }
}
