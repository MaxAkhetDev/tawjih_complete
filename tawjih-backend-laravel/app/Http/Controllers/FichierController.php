<?php

namespace App\Http\Controllers;

use App\Models\Baccalaureat;
use App\Models\Etudiant;
use App\Models\Fichier;
use App\Models\User;
use App\Notifications\CustomNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class FichierController extends Controller

   
{





    // Sends the requested file as a download, if found
    // public function download(File $file)
    // {
    //     $filePath = storage_path("app/uploads/{$file->generated_name}");

    //     if (file_exists($filePath)) {
    //         return response()->download($filePath, $file->original_name);
    //     } else {
    //         abort(404, 'File not found');
    //     }
    // }


    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Fichier::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {


          try{
            

            $et=Etudiant::find($request->etudiant_id);
            $bc =  $request->baccalaureat_id;

            if ($request->hasFile('attestation_bac')) {
                $fichier=new Fichier();
                $fichier->nom="attestation_bac";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->attestation_bac->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            if ($request->hasFile('attestation_bac_digital')) {
                $fichier=new Fichier();
                $fichier->nom="attestation_bac_digital";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->attestation_bac_digital->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            if ($request->hasFile('releve_note_national')) {
                $fichier=new Fichier();
                $fichier->nom="releve_note_national";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->releve_note_national->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            if ($request->hasFile('releve_note_regional')) {
                $fichier=new Fichier();
                $fichier->nom="releve_note_regional";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->releve_note_regional->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            if ($request->hasFile('releve_note_s1_2bac')) {
                $fichier=new Fichier();
                $fichier->nom="releve_note_s1_2bac";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->releve_note_s1_2bac->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            if ($request->hasFile('releve_note_s2_2bac')) {
                $fichier=new Fichier();
                $fichier->nom="releve_note_s2_2bac";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->releve_note_s2_2bac->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            if ($request->hasFile('releve_note_s1_1bac')) {
                $fichier=new Fichier();
                $fichier->nom="releve_note_s1_1bac";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->releve_note_s1_1bac->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            if ($request->hasFile('releve_note_s2_1bac')) {
                $fichier=new Fichier();
                $fichier->nom="releve_note_s2_1bac";
                $fichier->baccalaureat_id=$bc;
                $fichier->url = $request->releve_note_s2_1bac->store("Baccalaureat_files/etudiant_".($et->date_creation) , 'public');
                $fichier->save();
            }

            return response()->json(
                [
                    'status' => true,
                    'message' => "Etudiant ajouté avec succès !",
                ],
                200
            );

        } catch (\Throwable $th) {

            return response()->json(
                ["status"=>false,
                "message"=>$th->getMessage(),
                ],400
            );
            
        }

    }

    /**
     * Display the specified resource.
     */
    public function show(Fichier $fichier)
    {
        return response()->json($fichier);
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Fichier $fichier)
    {
        $fic = $request->validate([
            'nom' => 'required',
            'type' => 'required',
            'url' => 'required',
            'categorie' => 'required',
            'etudiant_id' => 'required',
        ]);
        $fichier->update($fic);
        return response()->json($fichier);
    }

     /**
     * Récupérer les fichiers d'un étudiant donné.
     */
    public function byEtudiant($etudiant_id)
    {
        $fichiers = Fichier::where('etudiant_id', $etudiant_id)->get();
        return response()->json($fichiers);
    }

    /**
     * Récupérer les fichiers des étudiants suivis par un conseiller donné.
     */
    public function byConseiller($conseiller_id)
    {
        // On suppose que la table baccalaureats a un champ etudiant_id
        $etudiantIds = Etudiant::where('conseiller_id', $conseiller_id)->pluck('id');
        $baccalaureatIds = \App\Models\Baccalaureat::whereIn('etudiant_id', $etudiantIds)->pluck('id');
        $fichiers = Fichier::whereIn('baccalaureat_id', $baccalaureatIds)->get();
        return response()->json($fichiers);
    }

    /**
     * Valider un fichier (document) par un conseiller.
     */
    public function validateDocument(Request $request, Fichier $fichier)
    {
        $data = $request->validate([
            'status' => 'required|in:validated,rejected',
            'validated_by' => 'nullable|integer', // conseiller id
            'validation_comment' => 'nullable|string',
        ]);
        
        $oldStatus = $fichier->status;
        $fichier->status = $data['status'];
        $fichier->validated_by = $data['validated_by'] ?? null;
        $fichier->validated_at = now();
        $fichier->validation_comment = $data['validation_comment'] ?? null;
        $fichier->save();

        // Envoyer notification à l'étudiant concerné si le statut a changé
        if ($oldStatus !== $data['status']) {
            try {
                // Récupérer l'étudiant via le baccalauréat
                $baccalaureat = Baccalaureat::find($fichier->baccalaureat_id);
                if ($baccalaureat) {
                    $etudiant = Etudiant::find($baccalaureat->etudiant_id);
                    if ($etudiant && $etudiant->user_id) {
                        $user = User::find($etudiant->user_id);
                        $validator = User::find($data['validated_by']) ?? $request->user();
                        
                        if ($user && $validator) {
                            $statusText = $data['status'] === 'validated' ? 'validé' : 'rejeté';
                            $title = 'Statut de document mis à jour';
                            $message = "Votre document '{$fichier->type_document}' a été {$statusText}.";
                            
                            if (!empty($data['validation_comment'])) {
                                $message .= " Commentaire: {$data['validation_comment']}";
                            }

                            $additionalData = [
                                'document_id' => $fichier->id,
                                'document_type' => $fichier->type_document,
                                'status' => $data['status'],
                                'validation_comment' => $data['validation_comment'] ?? '',
                                'date' => now()->format('Y-m-d H:i:s')
                            ];

                            // Utiliser le même pattern que les assignations avec logging détaillé
                            \Log::info('Tentative d\'envoi de notification de document', [
                                'user_id' => $user->id,
                                'user_email' => $user->email,
                                'document_id' => $fichier->id,
                                'document_type' => $fichier->type_document,
                                'status' => $data['status'],
                                'validator_id' => $validator->id
                            ]);

                            $user->notify(new CustomNotification(
                                'document_status',
                                $title,
                                $message,
                                $validator,
                                $additionalData,
                                $data['status'] === 'validated' ? 'check-circle' : 'x-circle',
                                $data['status'] === 'validated' ? 'green' : 'red'
                            ));
                            
                            \Log::info("Notification de document envoyée avec succès à l'étudiant {$etudiant->nom} {$etudiant->prenom} pour le document {$fichier->type_document}");
                        } else {
                            \Log::warning("User ou validator introuvable pour l'envoi de notification", [
                                'user_found' => $user ? true : false,
                                'validator_found' => $validator ? true : false,
                                'etudiant_user_id' => $etudiant->user_id,
                                'validated_by' => $data['validated_by']
                            ]);
                        }
                    } else {
                        \Log::warning("Étudiant ou user_id introuvable pour le fichier", [
                            'fichier_id' => $fichier->id,
                            'etudiant_found' => $etudiant ? true : false,
                            'etudiant_user_id' => $etudiant ? $etudiant->user_id : null
                        ]);
                    }
                } else {
                    \Log::warning("Baccalauréat introuvable pour le fichier", [
                        'fichier_id' => $fichier->id,
                        'baccalaureat_id' => $fichier->baccalaureat_id
                    ]);
                }
            } catch (\Exception $e) {
                \Log::error('Erreur lors de l\'envoi de la notification de document', [
                    'fichier_id' => $fichier->id,
                    'error' => $e->getMessage(),
                    'trace' => $e->getTraceAsString()
                ]);
            }
        }

        return response()->json([
            'status' => true,
            'message' => $data['status'] === 'validated' ? 'Fichier validé avec succès.' : 'Fichier rejeté.',
            'fichier' => $fichier
        ]);
    }

    /**
     * Récupérer tous les fichiers groupés par étudiant.
     */
    public function getGroupedByStudents()
    {
        try {
            // Récupérer tous les fichiers avec leurs relations
            $fichiers = Fichier::with([
                'baccalaureat.etudiant:id,nom,prenom,email,tel'
            ])->get();

            // Grouper les fichiers par étudiant
            $groupedFichiers = [];

            foreach ($fichiers as $fichier) {
                if ($fichier->baccalaureat && $fichier->baccalaureat->etudiant) {
                    $etudiant = $fichier->baccalaureat->etudiant;
                    $etudiantId = $etudiant->id;

                    // Initialiser le groupe pour cet étudiant s'il n'existe pas
                    if (!isset($groupedFichiers[$etudiantId])) {
                        $groupedFichiers[$etudiantId] = [
                            'etudiant' => [
                                'id' => $etudiant->id,
                                'nom' => $etudiant->nom,
                                'prenom' => $etudiant->prenom,
                                'email' => $etudiant->email,
                                'tel' => $etudiant->tel,
                            ],
                            'fichiers_count' => 0,
                            'fichiers' => []
                        ];
                    }

                    // Ajouter le fichier au groupe de cet étudiant
                    $groupedFichiers[$etudiantId]['fichiers'][] = [
                        'id' => $fichier->id,
                        'nom' => $fichier->nom,
                        'url' => $fichier->url,
                        'type' => $fichier->type,
                        'categorie' => $fichier->categorie,
                        'status' => $fichier->status,
                        'validated_by' => $fichier->validated_by,
                        'validated_at' => $fichier->validated_at,
                        'validation_comment' => $fichier->validation_comment,
                        'created_at' => $fichier->created_at,
                        'updated_at' => $fichier->updated_at,
                        'baccalaureat_id' => $fichier->baccalaureat_id
                    ];

                    // Mettre à jour le compteur
                    $groupedFichiers[$etudiantId]['fichiers_count'] = count($groupedFichiers[$etudiantId]['fichiers']);
                }
            }

            // Convertir en array indexé pour un meilleur JSON
            $result = array_values($groupedFichiers);

            return response()->json([
                'status' => true,
                'total_students' => count($result),
                'total_files' => $fichiers->count(),
                'data' => $result
            ]);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => 'Erreur lors de la récupération des fichiers groupés par étudiant.',
                'error' => $th->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Fichier $fichier)
    {
        $fichier->delete();
        return response()->json(['message' => "fichier supprimé"]);
    }

}
