<?php
namespace App\Http\Controllers;
use Illuminate\Http\Request;

use App\Models\Transaction;
use App\Models\AbonnementEleve;

class CmiLocalTestController extends Controller
{
    /**
     * Simule CMI « APPROVED »
     */
    public function success(Request $request)
    {
        $tx = Transaction::findOrFail($request->transaction_id);

        $tx->update([
            'statut'                     => 'reussi',
            'fournisseur_transaction_id' => fake()->numerify('########'),
            'paye_le'                    => now(),
        ]);

        // active l’abonnement
        $abo = $tx->etudiant->abonnements()->latest()->first();
        if ($abo) {
            $abo->update(['statut' => 'actif']);
        }

        return response()->json([
            'status'  => 'success',
            'message' => 'Paiement simulé « APPROVED »',
            'data'    => $tx,
        ]);
    }

    /**
     * Simule CMI « DECLINED »
     */
    public function fail(Request $request)
    {
        $tx = Transaction::findOrFail($request->transaction_id);

        $tx->update([
            'statut'                     => 'echec',
            'fournisseur_transaction_id' => null,
            'paye_le'                    => null,
        ]);

        return response()->json([
            'status'  => 'error',
            'message' => 'Paiement simulé « DECLINED »',
            'data'    => $tx,
        ], 422);
    }
}