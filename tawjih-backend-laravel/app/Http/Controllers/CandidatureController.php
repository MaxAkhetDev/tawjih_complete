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
        try {
            // Version simplifiée pour déboguer
            $candidatures = Candidature::with([
                'etudiant:id,nom,prenom,cne,email',
                'option'
            ])
                ->get();

            if ($candidatures->isEmpty()) {
                return response()->json([
                    'message' => 'Aucune candidature trouvée',
                    'total_students' => 0,
                    'total_candidatures' => 0,
                    'data' => []
                ]);
            }

            $groupedCandidatures = $candidatures->groupBy('etudiant_id');

            $result = $groupedCandidatures->map(function ($studentCandidatures) {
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
                            'option_id' => $candidature->option_id,
                        ];
                    })
                ];
            })->values();

            return response()->json([
                'total_students' => $result->count(),
                'total_candidatures' => $candidatures->count(),
                'data' => $result
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Erreur lors de la récupération des candidatures',
                'message' => $e->getMessage(),
                'line' => $e->getLine(),
                'file' => $e->getFile()
            ], 500);
        }
    }

    /**
     * Get all candidatures for all students (flat list).
     * Alternative pour une liste plate de toutes les candidatures.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getAllCandidatures()
    {
        try {
            $candidatures = Candidature::with([
                'etudiant:id,nom,prenom,cne,email',
                'option'
            ])
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json([
                'total' => $candidatures->count(),
                'candidatures' => $candidatures
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Erreur lors de la récupération des candidatures',
                'message' => $e->getMessage(),
                'line' => $e->getLine()
            ], 500);
        }
    }

    /**
     * Get candidatures statistics.
     * Statistiques des candidatures par statut, par université, etc.
     *
     * @return \Illuminate\Http\JsonResponse
     */
    public function getCandidaturesStats()
    {
        try {
            $totalCandidatures = Candidature::count();
            $studentsWithCandidatures = Candidature::distinct('etudiant_id')->count();

            $stats = [
                'by_status' => Candidature::selectRaw('status, COUNT(*) as count')
                    ->groupBy('status')
                    ->pluck('count', 'status'),
                    
                'total_candidatures' => $totalCandidatures,
                'students_with_candidatures' => $studentsWithCandidatures,
                'average_candidatures_per_student' => $studentsWithCandidatures > 0 ? 
                    round($totalCandidatures / $studentsWithCandidatures, 2) : 0
            ];

            return response()->json($stats);
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Erreur lors de la récupération des statistiques',
                'message' => $e->getMessage(),
                'line' => $e->getLine()
            ], 500);
        }
    }
}