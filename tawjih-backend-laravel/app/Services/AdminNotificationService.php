<?php

namespace App\Services;

use App\Models\User;
use App\Notifications\AdminActionNotification;
use Illuminate\Support\Facades\Log;

class AdminNotificationService
{
    /**
     * Envoyer une notification aux administrateurs
     */
    public static function notifyAdmins(string $action, User $actor, $target = null, array $details = [])
    {
        try {
            // Récupérer tous les administrateurs
            $admins = User::role('admin')->get();
            
            if ($admins->isEmpty()) {
                Log::warning('Aucun administrateur trouvé pour la notification', [
                    'action' => $action,
                    'actor_id' => $actor->id
                ]);
                return false;
            }

            // Créer la notification
            $notification = new AdminActionNotification($action, $actor, $target, $details);
            
            // Envoyer à tous les admins
            foreach ($admins as $admin) {
                // Ne pas notifier l'acteur s'il est admin
                if ($admin->id !== $actor->id) {
                    $admin->notify($notification);
                }
            }

            // Log de l'action pour audit
            Log::info('Notification admin envoyée', [
                'action' => $action,
                'actor_id' => $actor->id,
                'actor_name' => $actor->nom . ' ' . $actor->prenom,
                'target_type' => $target ? class_basename($target) : null,
                'target_id' => $target ? $target->id : null,
                'details' => $details,
                'admins_notified' => $admins->count()
            ]);

            return true;

        } catch (\Exception $e) {
            Log::error('Erreur lors de l\'envoi de notification admin', [
                'action' => $action,
                'actor_id' => $actor->id,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            
            return false;
        }
    }

    /**
     * Envoyer une notification de validation de document
     */
    public static function documentValidated(User $validator, $document, array $details = [])
    {
        $details['document_type'] = $details['document_type'] ?? class_basename($document);
        $details['document_name'] = $details['document_name'] ?? ($document->nom ?? 'Document');
        
        return self::notifyAdmins('document_validated', $validator, $document, $details);
    }

    /**
     * Envoyer une notification de rejet de document
     */
    public static function documentRejected(User $validator, $document, string $reason = '', array $details = [])
    {
        $details['document_type'] = $details['document_type'] ?? class_basename($document);
        $details['document_name'] = $details['document_name'] ?? ($document->nom ?? 'Document');
        $details['rejection_reason'] = $reason;
        $details['description'] = "Raison: {$reason}";
        
        return self::notifyAdmins('document_rejected', $validator, $document, $details);
    }

    /**
     * Envoyer une notification d'assignation d'étudiant
     */
    public static function studentAssigned(User $assigner, $student, $target = null, array $details = [])
    {
        $details['student_name'] = $student->nom . ' ' . $student->prenom;
        $details['student_email'] = $student->email ?? 'N/A';
        
        if ($target) {
            $details['assigned_to'] = class_basename($target);
            $details['assigned_to_id'] = $target->id;
        }
        
        return self::notifyAdmins('student_assigned', $assigner, $student, $details);
    }

    /**
     * Notifier le conseiller assigné et les admins
     */
    public static function conseillerAssigned(User $assigner, $student, User $conseiller, array $details = [])
    {
        // 1. Notifier le conseiller assigné
        try {
            $conseillerNotification = new \App\Notifications\ConseillerAssignedNotification(
                $student,
                $assigner,
                $details
            );
            
            $conseiller->notify($conseillerNotification);
            
            Log::info('Notification envoyée au conseiller', [
                'conseiller_id' => $conseiller->id,
                'conseiller_email' => $conseiller->email,
                'student_id' => $student->id,
                'assigner_id' => $assigner->id
            ]);
            
        } catch (\Exception $e) {
            Log::error('Erreur notification conseiller', [
                'conseiller_id' => $conseiller->id,
                'error' => $e->getMessage()
            ]);
        }
        
        // 2. Notifier tous les admins
        $adminDetails = [
            'student_name' => $student->nom . ' ' . $student->prenom,
            'conseiller_name' => "{$conseiller->first_name} {$conseiller->last_name}",
            'assigned_by' => "{$assigner->first_name} {$assigner->last_name}",
            'date_assignation' => now()->format('Y-m-d H:i:s'),
            'description' => "Étudiant {$student->nom} {$student->prenom} assigné au conseiller {$conseiller->first_name} {$conseiller->last_name}"
        ];
        
        return self::notifyAdmins('student_assigned', $assigner, $student, $adminDetails);
    }

    /**
     * Envoyer une notification de modification d'offre
     */
    public static function offerUpdated(User $editor, $offer, array $changes = [])
    {
        $details['offer_title'] = $offer->titre ?? $offer->nom ?? 'Offre';
        $details['changes'] = $changes;
        $details['description'] = 'Offre "' . ($offer->titre ?? 'Sans titre') . '" modifiée';
        
        return self::notifyAdmins('offer_updated', $editor, $offer, $details);
    }

    /**
     * Envoyer une notification de création d'offre
     */
    public static function offerCreated(User $creator, $offer, array $details = [])
    {
        $details['offer_title'] = $offer->titre ?? $offer->nom ?? 'Offre';
        $details['description'] = 'Nouvelle offre "' . ($offer->titre ?? 'Sans titre') . '" créée';
        
        return self::notifyAdmins('offer_created', $creator, $offer, $details);
    }

    /**
     * Envoyer une notification d'approbation d'abonnement
     */
    public static function subscriptionApproved(User $approver, $subscription, array $details = [])
    {
        $details['subscription_id'] = $subscription->id;
        $details['student_id'] = $subscription->etudiant_id ?? null;
        $details['offer_id'] = $subscription->offre_id ?? null;
        $details['amount'] = $subscription->montant ?? null;
        
        return self::notifyAdmins('subscription_approved', $approver, $subscription, $details);
    }

    /**
     * Envoyer une notification de changement de rôle
     */
    public static function userRoleChanged(User $changer, User $targetUser, string $oldRole, string $newRole)
    {
        $details = [
            'target_user_name' => $targetUser->nom . ' ' . $targetUser->prenom,
            'target_user_email' => $targetUser->email,
            'old_role' => $oldRole,
            'new_role' => $newRole,
            'description' => "Rôle changé de '{$oldRole}' vers '{$newRole}'"
        ];
        
        return self::notifyAdmins('user_role_changed', $changer, $targetUser, $details);
    }

    /**
     * Envoyer une notification d'action en masse
     */
    public static function bulkAction(User $actor, string $actionType, int $affectedCount, array $details = [])
    {
        $details['action_type'] = $actionType;
        $details['affected_count'] = $affectedCount;
        $details['description'] = "Action '{$actionType}' effectuée sur {$affectedCount} éléments";
        
        return self::notifyAdmins('bulk_action', $actor, null, $details);
    }

    /**
     * Envoyer une notification d'attribution de note
     */
    public static function gradeAssigned(User $teacher, $student, $test, $grade, array $details = [])
    {
        $details['student_name'] = $student->nom . ' ' . $student->prenom;
        $details['test_name'] = $test->nom ?? $test->titre ?? 'Test';
        $details['grade'] = $grade;
        $details['description'] = "Note {$grade} attribuée pour " . ($test->nom ?? 'le test');
        
        return self::notifyAdmins('grade_assigned', $teacher, $student, $details);
    }
}
