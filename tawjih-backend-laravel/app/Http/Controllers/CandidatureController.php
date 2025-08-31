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

    /**
     * Get all candidatures grouped by students.
     * Retourne toutes les candidatures déposées par chaque étudiant.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getAllCandidaturesByStudents()
    {
        $candidatures = Candidature::with([
            'etudiant:id,nom,prenom,cne,email',  // Sélectionner seulement les champs nécessaires de l'étudiant
            'option.ville:id,nom',
            'option.universite:id,nom',
            'option.branche:id,nom'
        ])
            ->orderBy('etudiant_id')
            ->orderBy('ordre_c')
            ->get()
            ->groupBy('etudiant_id');

        // Formater la réponse pour être plus lisible
        $result = $candidatures->map(function ($studentCandidatures) {
            $etudiant = $studentCandidatures->first()->etudiant;
            return [
                'etudiant' => [
                    'id' => $etudiant->id,
                    'nom' => $etudiant->nom,
                    'prenom' => $etudiant->prenom,
                    'cne' => $etudiant->cne,
                    'email' => $etudiant->email,
                ],
                'candidatures_count' => $studentCandidatures->count(),
                'candidatures' => $studentCandidatures->map(function ($candidature) {
                    return [
                        'id' => $candidature->id,
                        'date_c' => $candidature->date_c,
                        'ordre_c' => $candidature->ordre_c,
                        'status' => $candidature->status,
                        'option' => [
                            'id' => $candidature->option->id,
                            'ville' => $candidature->option->ville->nom ?? null,
                            'universite' => $candidature->option->universite->nom ?? null,
                            'branche' => $candidature->option->branche->nom ?? null,
                        ]
                    ];
                })
            ];
        })->values();

        return response()->json([
            'total_students' => $result->count(),
            'total_candidatures' => Candidature::count(),
            'data' => $result
        ]);
    }

    /**
     * Get all candidatures for all students (flat list).
     * Alternative pour une liste plate de toutes les candidatures.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getAllCandidatures()
    {
        $candidatures = Candidature::with([
            'etudiant:id,nom,prenom,cne,email',
            'option.ville:id,nom',
            'option.universite:id,nom',
            'option.branche:id,nom'
        ])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'total' => $candidatures->count(),
            'candidatures' => $candidatures
        ]);
    }

    /**
     * Get candidatures statistics.
     * Statistiques des candidatures par statut, par université, etc.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getCandidaturesStats()
    {
        $stats = [
            'by_status' => Candidature::selectRaw('status, COUNT(*) as count')
                ->groupBy('status')
                ->pluck('count', 'status'),
                
            'by_university' => Candidature::join('options', 'candidatures.option_id', '=', 'options.id')
                ->join('universites', 'options.universite_id', '=', 'universites.id')
                ->selectRaw('universites.nom as universite, COUNT(*) as count')
                ->groupBy('universites.id', 'universites.nom')
                ->orderBy('count', 'desc')
                ->pluck('count', 'universite'),
                
            'by_branch' => Candidature::join('options', 'candidatures.option_id', '=', 'options.id')
                ->join('branches', 'options.branche_id', '=', 'branches.id')
                ->selectRaw('branches.nom as branche, COUNT(*) as count')
                ->groupBy('branches.id', 'branches.nom')
                ->orderBy('count', 'desc')
                ->pluck('count', 'branche'),
                
            'total_candidatures' => Candidature::count(),
            'students_with_candidatures' => Candidature::distinct('etudiant_id')->count(),
            'average_candidatures_per_student' => round(
                Candidature::count() / max(Candidature::distinct('etudiant_id')->count(), 1), 
                2
            )
        ];

        return response()->json($stats);
    }
}