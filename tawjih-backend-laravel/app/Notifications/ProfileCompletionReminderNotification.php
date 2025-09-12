<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use App\Models\User;

class ProfileCompletionReminderNotification extends Notification
{
    use Queueable;

    protected $completionPercentage;

    /**
     * Create a new notification instance.
     */
    public function __construct($completionPercentage)
    {
        $this->completionPercentage = $completionPercentage;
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
            'type' => 'profile_completion_reminder',
            'title' => 'Complétez votre Profil',
            'message' => 'Votre profil est complété à ' . $this->completionPercentage . '%. Complétez-le pour accéder à plus de fonctionnalités.',
            'icon' => '👤',
            'color' => '#ff9800',
            'data' => [
                'completion_percentage' => $this->completionPercentage,
                'action_url' => '/profile/edit',
                'priority' => $this->completionPercentage < 50 ? 'high' : 'medium',
                'created_at' => now()->toISOString()
            ]
        ];
    }
}
