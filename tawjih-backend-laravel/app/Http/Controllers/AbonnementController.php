<?php

namespace App\Http\Controllers;

use App\Models\Abonnement;
use App\Models\User;
use App\Notifications\NewAbonnementNotification;
use App\Services\AdminNotificationService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Notification;

class AbonnementController extends Controller
{

    
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Abonnement::with(['etudiant', 'offre'])->get();


    }
    
    
    public function getByEtdId($id)
    {
        return Abonnement::where('etudiant_id', $id)->with(['etudiant', 'offre'])->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $ab = $request->validate([
            'etudiant_id'=>'required',
            'offre_id'=>'required',
            // 'montant'=>'required',
            'methode'=>'required',
            'status'=>'required',
            // 'reference_transaction'=>'required',
            // 'fichier_pdf'=>'required',
            // 'slug'=>'nullable'
        ]);
        Abonnement::create($ab);
        
        // Envoyer une notification aux administrateurs
        $admins = User::role('admin')->get();
        foreach ($admins as $admin) {
            $admin->notify(new NewAbonnementNotification($ab));
        }
        
        return $ab;
    }

    /**
     * Display the specified resource.
     */
    public function show(Abonnement $abonnement)
    {
        return $abonnement;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Abonnement $abonnement)
    {
        $ab = $request->validate([
            'etudiant_id'=>'required',
            'offre_id'=>'required',
            'montant'=>'required',
            'methode'=>'required',
            'status'=>'required',
            'reference_transaction'=>'required',
            'fichier_pdf'=>'required',
        ]);
        $abonnement->update($ab);
        return $ab;
    }

    /**
     * Approuver un abonnement
     */
    public function approve(Request $request, Abonnement $abonnement)
    {
        $abonnement->update(['status' => 'approved']);
        
        // Notifier les admins de l'approbation
        AdminNotificationService::subscriptionApproved(
            $request->user(),
            $abonnement,
            ['approved_at' => now()->toISOString()]
        );
        
        return response()->json([
            'message' => 'Abonnement approuvé',
            'abonnement' => $abonnement
        ]);
    }

    /**
     * Rejeter un abonnement
     */
    public function reject(Request $request, Abonnement $abonnement)
    {
        $request->validate([
            'reason' => 'required|string|max:500'
        ]);
        
        $abonnement->update([
            'status' => 'rejected',
            'rejection_reason' => $request->reason
        ]);
        
        // Notifier les admins du rejet
        AdminNotificationService::notifyAdmins(
            'subscription_rejected',
            $request->user(),
            $abonnement,
            [
                'rejection_reason' => $request->reason,
                'description' => 'Abonnement rejeté: ' . $request->reason
            ]
        );
        
        return response()->json([
            'message' => 'Abonnement rejeté',
            'abonnement' => $abonnement
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Abonnement $abonnement)
    {
        $abonnement->delete();
        return ['message' => "abonement supprimé"];
    }
}
