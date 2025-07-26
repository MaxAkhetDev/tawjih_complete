<?php

namespace App\Http\Controllers;

use App\Models\Transaction;
use App\Models\AbonnementEleve;
use Illuminate\Http\Request;

class CmiWebhookController extends Controller
{
    public function handle(Request $request)
    {
        $hash = $request->input('HASH');
        $tx   = Transaction::where('hash', $hash)->first();

        if (!$tx) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Transaction introuvable.',
            ], 404);
        }

        // Mise à jour
        $tx->update([
            'statut'                     => strtolower($request->input('Response')) === 'approved' ? 'reussi' : 'echec',
            'fournisseur_transaction_id' => $request->input('TransId'),
            'paye_le'                    => now(),
        ]);

        // Activation éventuelle de l’abonnement
        if ($tx->statut === 'reussi') {
            $abo = $tx->etudiant->abonnements()->latest()->first();
            if ($abo) {
                $abo->update(['statut' => 'actif']);
            }
        }

        // Réponse JSON pour le front / serveur
        return response()->json([
            'status'  => 'success',
            'message' => 'Webhook traité avec succès.',
            'data'    => [
                'transaction_id' => $tx->id,
                'statut'         => $tx->statut,
            ],
        ]);
    }
}