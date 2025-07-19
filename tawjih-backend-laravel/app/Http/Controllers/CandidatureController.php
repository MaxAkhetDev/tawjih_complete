<?php

namespace App\Http\Controllers;

use App\Models\Candidature;
use App\Models\Option;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CandidatureController extends Controller
{
    /**
     * Display a listing of candidatures for a specific student.
     *
     * @param  int  $etudiant_id
     * @return \Illuminate\Http\JsonResponse
     */
    public function index($etudiant_id)
    {
        $candidatures = Candidature::with([
            'option.ville',
            'option.universite',
            'option.branche'
        ])
            ->where('etudiant_id', $etudiant_id)
            ->orderBy('ordre_c')
            ->get();

        return response()->json($candidatures);
    }

    /**
     * Fetch all available options for candidature selection.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getOptions()
    {
        $options = Option::with([
            'ville',
            'universite',
            'branche'
        ])
            ->whereNull('deleted_at')
            ->get();

        return response()->json($options);
    }

    /**
     * Store a newly created candidature in storage.
     *
     * @param  \Illuminate\Http\Request
     * @return \Illuminate\Http\JsonResponse
     */
    public function store(Request $request)
    {
        $validator = $request->validate([
            'date_c' => 'required|date',
            'ordre_c' => 'required|integer|min:1',
            'status' => 'required|string|max:50',
            'option_id' => 'required|exists:options,id',
            'etudiant_id' => 'required|exists:etudiants,id',
        ]);

        // Check for duplicate option_id for the student
        $exists = Candidature::where('etudiant_id', $request->etudiant_id)
            ->where('option_id', $request->option_id)
            ->exists();
        if ($exists) {
            return response()->json(['error' => 'Cette option est déjà sélectionnée.'], 422);
        }

        $candidature = Candidature::create($validator);

        // Load relationships for response
        $candidature->load(['option.ville', 'option.universite', 'option.branche']);

        return response()->json($candidature, 201);
    }

    /**
     * Display the specified candidature.
     *
     * @param  \App\Models\Candidature  $candidature
     * @return \Illuminate\Http\JsonResponse
     */
    public function show(Candidature $candidature)
    {
        $candidature->load(['option.ville', 'option.universite', 'option.branche']);
        return response()->json($candidature);
    }

    /**
     * Update the specified candidature's order.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \App\Models\Candidature  $candidature
     * @return \Illuminate\Http\JsonResponse
     */
    public function update(Request $request, Candidature $candidature)
    {
        $validated = $request->validate([
            'ordre_c' => 'sometimes|integer|min:1',
            'status' => 'sometimes|string|in:En attente,Approuvé,Rejeté',
        ]);

        $candidature->update($validated);
        $candidature->load(['option.ville', 'option.universite', 'option.branche']);

        return response()->json($candidature);
    }

    /**
     * Remove the specified candidature from storage.
     *
     * @param  \App\Models\Candidature  $candidature
     * @return \Illuminate\Http\JsonResponse
     */
    public function destroy(Candidature $candidature)
    {
        $candidature->delete();
        return response()->json(['message' => 'Candidature supprimée avec succès'], 200);
    }
}