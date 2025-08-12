<?php

namespace App\Http\Controllers;

use App\Models\Abonnement;
use App\Models\User;
use App\Notifications\NewAbonnementNotification;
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
        // $admins= User::where('role','admin')->first();//->first()
        // Notification::send($admins,new NewAbonnementNotification($ab));
        // $admins->notify(new NewAbonnementNotification($ab));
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
     * Remove the specified resource from storage.
     */
    public function destroy(Abonnement $abonnement)
    {
        $abonnement->delete();
        return ['message' => "abonement supprimé"];
    }
}
