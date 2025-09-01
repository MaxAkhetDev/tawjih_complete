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
            'option.ville:id,nom_fr,nom_ar,region_fr,region_ar,pays_fr,pays_ar',
            'option.universite:id,nom_fr,nom_ar,abr,tel,email,duree_formation,tarif,internat,status',
            'option.branche:id,nom_fr,nom_ar,description_fr,description_ar,niveau,domaine_fr,domaine_ar,specialite_fr,specialite_ar'
        ])
            ->where('etudiant_id', $etudiant_id)
            ->orderBy('ordre_c')
            ->get()
            ->map(function ($candidature) {
                return [
                    'id' => $candidature->id,
                    'date_c' => $candidature->date_c,
                    'ordre_c' => $candidature->ordre_c,
                    'status' => $candidature->status,
                    'created_at' => $candidature->created_at,
                    'updated_at' => $candidature->updated_at,
                    'option' => [
                        'id' => $candidature->option->id,
                        'ville' => [
                            'id' => $candidature->option->ville->id,
                            'nom_fr' => $candidature->option->ville->nom_fr,
                            'nom_ar' => $candidature->option->ville->nom_ar,
                            'region_fr' => $candidature->option->ville->region_fr,
                            'region_ar' => $candidature->option->ville->region_ar,
                            'pays_fr' => $candidature->option->ville->pays_fr,
                            'pays_ar' => $candidature->option->ville->pays_ar,
                        ],
                        'universite' => [
                            'id' => $candidature->option->universite->id,
                            'nom_fr' => $candidature->option->universite->nom_fr,
                            'nom_ar' => $candidature->option->universite->nom_ar,
                            'abr' => $candidature->option->universite->abr,
                            'tel' => $candidature->option->universite->tel,
                            'email' => $candidature->option->universite->email,
                            'duree_formation' => $candidature->option->universite->duree_formation,
                            'tarif' => $candidature->option->universite->tarif,
                            'internat' => $candidature->option->universite->internat,
                            'status' => $candidature->option->universite->status,
                        ],
                        'branche' => [
                            'id' => $candidature->option->branche->id,
                            'nom_fr' => $candidature->option->branche->nom_fr,
                            'nom_ar' => $candidature->option->branche->nom_ar,
                            'description_fr' => $candidature->option->branche->description_fr,
                            'description_ar' => $candidature->option->branche->description_ar,
                            'niveau' => $candidature->option->branche->niveau,
                            'domaine_fr' => $candidature->option->branche->domaine_fr,
                            'domaine_ar' => $candidature->option->branche->domaine_ar,
                            'specialite_fr' => $candidature->option->branche->specialite_fr,
                            'specialite_ar' => $candidature->option->branche->specialite_ar,
                        ]
                    ]
                ];
            });

        return response()->json([
            'etudiant_id' => $etudiant_id,
            'candidatures_count' => $candidatures->count(),
            'candidatures' => $candidatures
        ]);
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
            // Récupérer toutes les candidatures avec relations complètes
            $candidatures = Candidature::with([
                'etudiant:id,nom,prenom,cne,email,tel',
                'option.ville:id,nom_fr,nom_ar,region_fr,region_ar,pays_fr,pays_ar',
                'option.universite:id,nom_fr,nom_ar,abr,tel,email,duree_formation,tarif,internat,status',
                'option.branche:id,nom_fr,nom_ar,description_fr,description_ar,niveau,domaine_fr,domaine_ar,specialite_fr,specialite_ar'
            ])
                ->orderBy('etudiant_id')
                ->orderBy('ordre_c')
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
                        'tel' => $etudiant->tel,
                    ],
                    'candidatures_count' => $studentCandidatures->count(),
                    'candidatures' => $studentCandidatures->map(function ($candidature) {
                        return [
                            'id' => $candidature->id,
                            'date_c' => $candidature->date_c,
                            'ordre_c' => $candidature->ordre_c,
                            'status' => $candidature->status,
                            'created_at' => $candidature->created_at,
                            'updated_at' => $candidature->updated_at,
                            'option' => [
                                'id' => $candidature->option->id,
                                'ville' => [
                                    'id' => $candidature->option->ville->id,
                                    'nom_fr' => $candidature->option->ville->nom_fr,
                                    'nom_ar' => $candidature->option->ville->nom_ar,
                                    'region_fr' => $candidature->option->ville->region_fr,
                                    'region_ar' => $candidature->option->ville->region_ar,
                                    'pays_fr' => $candidature->option->ville->pays_fr,
                                    'pays_ar' => $candidature->option->ville->pays_ar,
                                ],
                                'universite' => [
                                    'id' => $candidature->option->universite->id,
                                    'nom_fr' => $candidature->option->universite->nom_fr,
                                    'nom_ar' => $candidature->option->universite->nom_ar,
                                    'abr' => $candidature->option->universite->abr,
                                    'tel' => $candidature->option->universite->tel,
                                    'email' => $candidature->option->universite->email,
                                    'duree_formation' => $candidature->option->universite->duree_formation,
                                    'tarif' => $candidature->option->universite->tarif,
                                    'internat' => $candidature->option->universite->internat,
                                    'status' => $candidature->option->universite->status,
                                ],
                                'branche' => [
                                    'id' => $candidature->option->branche->id,
                                    'nom_fr' => $candidature->option->branche->nom_fr,
                                    'nom_ar' => $candidature->option->branche->nom_ar,
                                    'description_fr' => $candidature->option->branche->description_fr,
                                    'description_ar' => $candidature->option->branche->description_ar,
                                    'niveau' => $candidature->option->branche->niveau,
                                    'domaine_fr' => $candidature->option->branche->domaine_fr,
                                    'domaine_ar' => $candidature->option->branche->domaine_ar,
                                    'specialite_fr' => $candidature->option->branche->specialite_fr,
                                    'specialite_ar' => $candidature->option->branche->specialite_ar,
                                ]
                            ]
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
                'etudiant:id,nom,prenom,cne,email,tel',
                'option.ville:id,nom_fr,nom_ar,region_fr,region_ar,pays_fr,pays_ar',
                'option.universite:id,nom_fr,nom_ar,abr,tel,email,duree_formation,tarif,internat,status',
                'option.branche:id,nom_fr,nom_ar,description_fr,description_ar,niveau,domaine_fr,domaine_ar,specialite_fr,specialite_ar'
            ])
                ->orderBy('created_at', 'desc')
                ->get()
                ->map(function ($candidature) {
                    return [
                        'id' => $candidature->id,
                        'date_c' => $candidature->date_c,
                        'ordre_c' => $candidature->ordre_c,
                        'status' => $candidature->status,
                        'created_at' => $candidature->created_at,
                        'updated_at' => $candidature->updated_at,
                        'etudiant' => [
                            'id' => $candidature->etudiant->id,
                            'nom' => $candidature->etudiant->nom,
                            'prenom' => $candidature->etudiant->prenom,
                            'nom_complet' => $candidature->etudiant->nom . ' ' . $candidature->etudiant->prenom,
                            'cne' => $candidature->etudiant->cne,
                            'email' => $candidature->etudiant->email,
                            'tel' => $candidature->etudiant->tel,
                        ],
                        'option' => [
                            'id' => $candidature->option->id,
                            'ville' => [
                                'id' => $candidature->option->ville->id,
                                'nom_fr' => $candidature->option->ville->nom_fr,
                                'nom_ar' => $candidature->option->ville->nom_ar,
                                'region_fr' => $candidature->option->ville->region_fr,
                                'region_ar' => $candidature->option->ville->region_ar,
                                'pays_fr' => $candidature->option->ville->pays_fr,
                                'pays_ar' => $candidature->option->ville->pays_ar,
                            ],
                            'universite' => [
                                'id' => $candidature->option->universite->id,
                                'nom_fr' => $candidature->option->universite->nom_fr,
                                'nom_ar' => $candidature->option->universite->nom_ar,
                                'abr' => $candidature->option->universite->abr,
                                'tel' => $candidature->option->universite->tel,
                                'email' => $candidature->option->universite->email,
                                'duree_formation' => $candidature->option->universite->duree_formation,
                                'tarif' => $candidature->option->universite->tarif,
                                'internat' => $candidature->option->universite->internat,
                                'status' => $candidature->option->universite->status,
                            ],
                            'branche' => [
                                'id' => $candidature->option->branche->id,
                                'nom_fr' => $candidature->option->branche->nom_fr,
                                'nom_ar' => $candidature->option->branche->nom_ar,
                                'description_fr' => $candidature->option->branche->description_fr,
                                'description_ar' => $candidature->option->branche->description_ar,
                                'niveau' => $candidature->option->branche->niveau,
                                'domaine_fr' => $candidature->option->branche->domaine_fr,
                                'domaine_ar' => $candidature->option->branche->domaine_ar,
                                'specialite_fr' => $candidature->option->branche->specialite_fr,
                                'specialite_ar' => $candidature->option->branche->specialite_ar,
                            ]
                        ]
                    ];
                });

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