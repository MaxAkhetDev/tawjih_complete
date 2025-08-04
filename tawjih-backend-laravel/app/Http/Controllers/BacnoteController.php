<?php

namespace App\Http\Controllers;

use App\Models\Baccalaureat;
use App\Models\Etudiant;
use App\Models\Fichier;
use App\Models\Note;
use Illuminate\Http\Request;

class BacnoteController extends Controller
{
    //
    public function store(Request $request)
    {
        try {
            $bacData = $request->validate([
                'etab_nom_1bac' => ["required", "string"],
                'etab_adresse' => ["required", "string"],
                'etab_nom_2bac' => ["required", "string"],
                'etab_type' => ["required", "string"],
                'filiere_1bac' => ["required", "string"],
                'filiere_2bac' => ["required", "string"],
                'option' => ["required", "string"],
                'bac_type' => ["required", "string"],
                'annee_1bac' => ["required", "integer"],
                'annee_2bac' => ["required", "integer"],
                'etudiant_id' => ["required", "integer"],
            ], [
                'required' => 'Le champ :attribute est obligatoire.',
                'string' => 'Le champ :attribute doit être une chaîne de caractères.',
                'integer' => 'Le champ :attribute doit être un nombre entier.',
            ]);

            $noteData = $request->validate([
                'moy_regional' => ['required', 'numeric'],
                'note_ar_regional' => ['required', 'numeric'],
                'note_fr_regional' => ['required', 'numeric'],
                'moy_general_cc_1bac' => ['required', 'numeric'],
                'moy_cc_s1_2bac' => ['required', 'numeric'],
                'note_cc_math' => ['required', 'numeric'],
                'note_cc_pc' => ['required', 'numeric'],
                'note_cc_fr' => ['required', 'numeric'],
                'note_cc_ang' => ['required', 'numeric'],
                'note_cc_sp' => ['required', 'numeric'],
            ], [
                'required' => 'Le champ :attribute est obligatoire.',
                'numeric' => 'Le champ :attribute doit être un nombre.',
            ]);

            // Check if bac exists (by id)
            $bc = null;
            if ($request->has('id') && $request->id) {
                $bc = Baccalaureat::find($request->id);
                if ($bc) {
                    $bc->update($bacData);
                }
            }
            if (!$bc) {
                $bc = Baccalaureat::create($bacData);
            }

            // Update or create note
            $note = Note::where('baccalaureat_id', $bc->id)->first();
            $noteData["baccalaureat_id"] = $bc->id;
            if ($note) {
                $note->update($noteData);
            } else {
                $note = Note::create($noteData);
            }

            $et = Etudiant::find($request->etudiant_id);

            // Handle files
            $fileFields = [
                'attestation_bac',
                'attestation_bac_digital',
                'releve_note_national',
                'releve_note_regional',
                'releve_note_s1_2bac',
                'releve_note_s2_2bac',
                'releve_note_s1_1bac',
                'releve_note_s2_1bac',
            ];

            foreach ($fileFields as $field) {
                if ($request->hasFile($field)) {
                    $fichier = Fichier::where('baccalaureat_id', $bc->id)
                        ->where('nom', $field)
                        ->first();
                    $url = $request->$field->store("Baccalaureat_files/etudiant_" . ($et->date_creation), 'public');
                    if ($fichier) {
                        $fichier->url = $url;
                        $fichier->save();
                    } else {
                        Fichier::create([
                            'nom' => $field,
                            'baccalaureat_id' => $bc->id,
                            'url' => $url,
                        ]);
                    }
                }
            }

            // Load related note and fichiers for response
            $bc->load(['note', 'fichiers']);

            // Flatten all fields into a single array
            $bacnote = $bc->toArray();

            // Merge note fields into bacnote (flat array)
            if (isset($bacnote['note']) && is_array($bacnote['note'])) {
                foreach ($bacnote['note'] as $key => $value) {
                    if ($key !== 'id' && $key !== 'baccalaureat_id' && $key !== 'created_at' && $key !== 'updated_at') {
                        $bacnote[$key] = $value;
                    }
                }
                unset($bacnote['note']);
            }

            // Add fichiers as flat fields (e.g., attestation_bac_url)
            if (isset($bacnote['fichiers']) && is_array($bacnote['fichiers'])) {
                foreach ($bacnote['fichiers'] as $fichier) {
                    $fieldName = $fichier['nom'] . '_url';
                    $bacnote[$fieldName] = $fichier['url'];
                }
                unset($bacnote['fichiers']);
            }

            return response()->json(
                [
                    'status' => true,
                    'message' => "Etudiant ajouté/mis à jour avec succès !",
                    "bacnote" => $bacnote,
                ],
                200
            );

        } catch (\Throwable $th) {
            return response()->json(
                [
                    "status" => false,
                    "message" => $th->getMessage(),
                ], 400
            );
        }
    }

    public function show($etudiant_id)
    {
        try {
            $bac = Baccalaureat::where('etudiant_id', $etudiant_id)
                ->with(['note', 'fichiers'])
                ->first();

            if (!$bac) {
                return response()->json([
                    'status' => false,
                    'message' => 'Baccalaureat not found for this etudiant.',
                ], 404);
            }

            $bacnote = $bac->toArray();

            // Merge note fields into bacnote (flat array)
            if (isset($bacnote['note']) && is_array($bacnote['note'])) {
                foreach ($bacnote['note'] as $key => $value) {
                    if ($key !== 'id' && $key !== 'baccalaureat_id' && $key !== 'created_at' && $key !== 'updated_at') {
                        $bacnote[$key] = $value;
                    }
                }
                unset($bacnote['note']);
            }

            // Add fichiers as flat fields (e.g., attestation_bac_url)
            if (isset($bacnote['fichiers']) && is_array($bacnote['fichiers'])) {
                foreach ($bacnote['fichiers'] as $fichier) {
                    $fieldName = $fichier['nom'] . '_url';
                    $bacnote[$fieldName] = $fichier['url'];
                }
                unset($bacnote['fichiers']);
            }

            return response()->json([
                'status' => true,
                'bacnote' => $bacnote,
            ], 200);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage(),
            ], 400);
        }
    }

    /**
     * Met à jour le baccalauréat et ses notes à partir de l'id de l'étudiant.
     */
    public function updateByEtudiantId(Request $request, $etudiant_id)
    {
        try {
            $bacData = $request->validate([
                'etab_nom_1bac' => ["required", "string"],
                'etab_adresse' => ["required", "string"],
                'etab_nom_2bac' => ["required", "string"],
                'etab_type' => ["required", "string"],
                'filiere_1bac' => ["required", "string"],
                'filiere_2bac' => ["required", "string"],
                'option' => ["required", "string"],
                'bac_type' => ["required", "string"],
                'annee_1bac' => ["required", "integer"],
                'annee_2bac' => ["required", "integer"],
            ], [
                'required' => 'Le champ :attribute est obligatoire.',
                'string' => 'Le champ :attribute doit être une chaîne de caractères.',
                'integer' => 'Le champ :attribute doit être un nombre entier.',
            ]);

            $noteData = $request->validate([
                'moy_regional' => ['required', 'numeric'],
                'note_ar_regional' => ['required', 'numeric'],
                'note_fr_regional' => ['required', 'numeric'],
                'moy_general_cc_1bac' => ['required', 'numeric'],
                'moy_cc_s1_2bac' => ['required', 'numeric'],
                'note_cc_math' => ['required', 'numeric'],
                'note_cc_pc' => ['required', 'numeric'],
                'note_cc_fr' => ['required', 'numeric'],
                'note_cc_ang' => ['required', 'numeric'],
                'note_cc_sp' => ['required', 'numeric'],
            ], [
                'required' => 'Le champ :attribute est obligatoire.',
                'numeric' => 'Le champ :attribute doit être un nombre.',
            ]);

            $bc = Baccalaureat::where('etudiant_id', $etudiant_id)->first();
            if (!$bc) {
                return response()->json([
                    'status' => false,
                    'message' => 'Aucun baccalauréat trouvé pour cet étudiant.',
                ], 404);
            }
            $bc->update($bacData);

            // Update or create note
            $note = Note::where('baccalaureat_id', $bc->id)->first();
            $noteData["baccalaureat_id"] = $bc->id;
            if ($note) {
                $note->update($noteData);
            } else {
                $note = Note::create($noteData);
            }

            $et = Etudiant::find($etudiant_id);

            // Handle files (optionnel, si tu veux permettre la mise à jour des fichiers aussi)
            $fileFields = [
                'attestation_bac',
                'attestation_bac_digital',
                'releve_note_national',
                'releve_note_regional',
                'releve_note_s1_2bac',
                'releve_note_s2_2bac',
                'releve_note_s1_1bac',
                'releve_note_s2_1bac',
            ];

            foreach ($fileFields as $field) {
                if ($request->hasFile($field)) {
                    $fichier = Fichier::where('baccalaureat_id', $bc->id)
                        ->where('nom', $field)
                        ->first();
                    $url = $request->$field->store("Baccalaureat_files/etudiant_" . ($et->date_creation), 'public');
                    if ($fichier) {
                        $fichier->url = $url;
                        $fichier->save();
                    } else {
                        Fichier::create([
                            'nom' => $field,
                            'baccalaureat_id' => $bc->id,
                            'url' => $url,
                        ]);
                    }
                }
            }

            // Load related note and fichiers for response
            $bc->load(['note', 'fichiers']);

            // Flatten all fields into a single array
            $bacnote = $bc->toArray();

            // Merge note fields into bacnote (flat array)
            if (isset($bacnote['note']) && is_array($bacnote['note'])) {
                foreach ($bacnote['note'] as $key => $value) {
                    if ($key !== 'id' && $key !== 'baccalaureat_id' && $key !== 'created_at' && $key !== 'updated_at') {
                        $bacnote[$key] = $value;
                    }
                }
                unset($bacnote['note']);
            }

            // Add fichiers as flat fields (e.g., attestation_bac_url)
            if (isset($bacnote['fichiers']) && is_array($bacnote['fichiers'])) {
                foreach ($bacnote['fichiers'] as $fichier) {
                    $fieldName = $fichier['nom'] . '_url';
                    $bacnote[$fieldName] = $fichier['url'];
                }
                unset($bacnote['fichiers']);
            }

            return response()->json([
                'status' => true,
                'message' => 'Baccalauréat et notes mis à jour avec succès !',
                'bacnote' => $bacnote,
            ], 200);

        } catch (\Throwable $th) {
            return response()->json([
                'status' => false,
                'message' => $th->getMessage(),
            ], 400);
        }
    }
}
