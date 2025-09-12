<?php

use Illuminate\Support\Facades\Route;

// Route de test pour les notifications de documents avec la nouvelle logique
Route::get('/test-document-notification-fix', function () {
    try {
        $fichier = \App\Models\Fichier::first();
        if (!$fichier) {
            return response()->json(['message' => 'Aucun fichier trouvé pour le test']);
        }

        echo "Fichier ID: {$fichier->id}\n";
        echo "Type document: {$fichier->type_document}\n";
        echo "Baccalaureat ID: {$fichier->baccalaureat_id}\n";

        // Test de la nouvelle logique
        $baccalaureat = \App\Models\Baccalaureat::find($fichier->baccalaureat_id);
        if (!$baccalaureat) {
            return response()->json(['error' => 'Baccalauréat non trouvé']);
        }

        echo "Baccalaureat trouvé - Etudiant ID: {$baccalaureat->etudiant_id}\n";

        $etudiant = \App\Models\Etudiant::find($baccalaureat->etudiant_id);
        if (!$etudiant) {
            return response()->json(['error' => 'Étudiant non trouvé']);
        }

        echo "Étudiant trouvé: {$etudiant->nom} {$etudiant->prenom}\n";
        echo "User ID: {$etudiant->user_id}\n";

        if (!$etudiant->user_id) {
            return response()->json(['error' => 'Aucun user_id pour cet étudiant']);
        }

        $user = \App\Models\User::find($etudiant->user_id);
        if (!$user) {
            return response()->json(['error' => 'User non trouvé']);
        }

        echo "User trouvé: {$user->name}\n";

        $admin = \App\Models\User::role('admin')->first();
        $notificationsBefore = \Illuminate\Notifications\DatabaseNotification::count();

        // Test de notification
        $user->notify(new \App\Notifications\CustomNotification(
            'document_status',
            'Test - Document validé',
            "Votre document '{$fichier->type_document}' a été validé avec succès.",
            $admin,
            [
                'document_id' => $fichier->id,
                'document_type' => $fichier->type_document,
                'status' => 'validated',
                'date' => now()->format('Y-m-d H:i:s')
            ],
            'check-circle',
            'green'
        ));

        $notificationsAfter = \Illuminate\Notifications\DatabaseNotification::count();

        return response()->json([
            'success' => true,
            'message' => 'Test de notification réussi',
            'fichier_id' => $fichier->id,
            'etudiant' => $etudiant->nom . ' ' . $etudiant->prenom,
            'user' => $user->name,
            'document_type' => $fichier->type_document,
            'notifications_before' => $notificationsBefore,
            'notifications_after' => $notificationsAfter,
            'notification_sent' => $notificationsAfter > $notificationsBefore
        ]);

    } catch (\Exception $e) {
        return response()->json(['error' => $e->getMessage()], 500);
    }
});
