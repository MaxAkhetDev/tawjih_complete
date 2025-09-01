<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    use HasFactory;

    protected $fillable = [
        'sender_id',
        'receiver_id',
        'content',
        'type',
        'broadcast_recipients',
        'read_at',
        'is_read'
    ];

    protected $casts = [
        'broadcast_recipients' => 'array',
        'read_at' => 'datetime',
        'is_read' => 'boolean'
    ];

    /**
     * Relation avec l'expéditeur
     */
    public function sender()
    {
        return $this->belongsTo(User::class, 'sender_id');
    }

    /**
     * Relation avec le destinataire
     */
    public function receiver()
    {
        return $this->belongsTo(User::class, 'receiver_id');
    }

    /**
     * Marquer le message comme lu
     */
    public function markAsRead()
    {
        $this->update([
            'is_read' => true,
            'read_at' => now()
        ]);
    }

    /**
     * Scope pour les messages privés entre deux utilisateurs
     */
    public function scopePrivateBetween($query, $user1Id, $user2Id)
    {
        return $query->where('type', 'private')
                    ->where(function($q) use ($user1Id, $user2Id) {
                        $q->where(function($q2) use ($user1Id, $user2Id) {
                            $q2->where('sender_id', $user1Id)
                               ->where('receiver_id', $user2Id);
                        })->orWhere(function($q2) use ($user1Id, $user2Id) {
                            $q2->where('sender_id', $user2Id)
                               ->where('receiver_id', $user1Id);
                        });
                    });
    }

    /**
     * Scope pour les messages reçus par un utilisateur
     */
    public function scopeReceivedBy($query, $userId)
    {
        return $query->where(function($q) use ($userId) {
            $q->where('receiver_id', $userId)
              ->orWhere(function($q2) use ($userId) {
                  $q2->where('type', 'broadcast')
                     ->whereJsonContains('broadcast_recipients', $userId);
              });
        });
    }

    /**
     * Scope pour les messages envoyés par un utilisateur
     */
    public function scopeSentBy($query, $userId)
    {
        return $query->where('sender_id', $userId);
    }

    /**
     * Scope pour les messages non lus
     */
    public function scopeUnread($query)
    {
        return $query->where('is_read', false);
    }

    /**
     * Vérifier si l'utilisateur peut voir ce message
     */
    public function canBeViewedBy($userId)
    {
        // L'expéditeur peut toujours voir ses messages
        if ($this->sender_id == $userId) {
            return true;
        }

        // Pour les messages privés
        if ($this->type === 'private' && $this->receiver_id == $userId) {
            return true;
        }

        // Pour les messages broadcast
        if ($this->type === 'broadcast' && in_array($userId, $this->broadcast_recipients ?? [])) {
            return true;
        }

        return false;
    }
}
