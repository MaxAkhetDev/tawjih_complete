<?php

namespace App\Http\Controllers;

use App\Models\Universite;
use Illuminate\Http\Request;

class UniversiteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $universites = Universite::all();
        return response()->json($universites);
    }



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        try {
            $uni = $request->validate([
                'abr' => 'required',
                'nom_ar' => 'required',
                'nom_fr' => 'required',
                'tel' => 'required',
                'email' => 'required',
                'duree_formation' => 'required',
                'tarif' => 'required',
                'internat' => 'required',
                'status' => 'required',
                'id' => 'sometimes|exists:universites,id',
            ]);

            if (isset($uni['id']) && $uni['id']) {
                $universite = Universite::find($uni['id']);
                $universite->update($uni);
                return response()->json([
                    'message' => 'Université mise à jour avec succès',
                    'status' => true,
                    'universite' => $universite
                ], 200);
            } else {
                $universite = Universite::create($uni);
                return response()->json([
                    'message' => 'Université ajoutée avec succès',
                    'status' => true,
                    'universite' => $universite
                ], 201);
            }
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Erreur: ' . $e->getMessage(),
                'status' => false
            ], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(Universite $universite)
    {
        return response()->json($universite);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Universite $universite)
    {
        $uni = $request->validate([
            'abr' => 'required',
            'nom_ar' => 'required',
            'nom_fr' => 'required',
            'tel' => 'required',
            'email' => 'required',
            'duree_formation' => 'required',
            'tarif' => 'required',
            'internat' => 'required',
            'status' => 'required',
        ]);
        $universite->update($uni);
        return response()->json($universite);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Universite $universite)
    {
        $universite->delete();
        return response()->json(['message' => "universite supprimé"]);
    }
}
