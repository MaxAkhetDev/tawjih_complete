<?php

namespace App\Http\Controllers;

use App\Models\Offre;
use App\Services\AdminNotificationService;
use Illuminate\Http\Request;

class OffreController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Offre::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $off = $request->validate([
            'titre' => 'required',
            'prix' => 'required',
            'fonctionnalites' => 'required|array',
            'fonctionnalites.*' => 'string',
            'description' => 'required',
            'user_id' => 'required',
            'duree' => 'nullable',
            'duree_unite' => 'nullable',
            'date_debut' => 'nullable|date',
            'is_active' => 'nullable|boolean',
        ]);
        $offre = Offre::create($off);
        
        // Notifier les admins de la création d'offre
        AdminNotificationService::offerCreated(
            $request->user(),
            $offre,
            ['created_by_role' => $request->user()->getRoleNames()->first()]
        );
        
        return response()->json($offre, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Offre $offre)
    {
        return response()->json($offre);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Offre $offre)
    {
        // Capturer les anciennes valeurs pour tracking
        $originalData = $offre->toArray();
        
        $off = $request->validate([
            'titre' => 'required',
            'prix' => 'required',
            'fonctionnalites' => 'required|array',
            'fonctionnalites.*' => 'string',
            'description' => 'required',
            'user_id' => 'required',
            'duree' => 'nullable',
            'duree_unite' => 'nullable',
            'date_debut' => 'nullable|date',
            'is_active' => 'nullable|boolean',
        ]);
        
        $offre->update($off);
        
        // Déterminer les changements effectués
        $changes = [];
        foreach ($off as $key => $value) {
            if (isset($originalData[$key]) && $originalData[$key] != $value) {
                $changes[$key] = [
                    'old' => $originalData[$key],
                    'new' => $value
                ];
            }
        }
        
        // Notifier les admins de la modification
        if (!empty($changes)) {
            AdminNotificationService::offerUpdated(
                $request->user(),
                $offre,
                $changes
            );
        }
        
        return response()->json($offre);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Offre $offre)
    {
        $offre->delete();
        return response()->json(['message' => "offre supprimé"]);
    }
}
