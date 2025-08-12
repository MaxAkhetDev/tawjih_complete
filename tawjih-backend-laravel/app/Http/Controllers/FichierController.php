<?php

namespace App\Http\Controllers;

use App\Models\Etudiant;
use App\Models\Fichier;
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
        $fichier->status = $data['status'];
        $fichier->validated_by = $data['validated_by'] ?? null;
        $fichier->validated_at = now();
        $fichier->validation_comment = $data['validation_comment'] ?? null;
        $fichier->save();
        return response()->json([
            'status' => true,
            'message' => $data['status'] === 'validated' ? 'Fichier validé avec succès.' : 'Fichier rejeté.',
            'fichier' => $fichier
        ]);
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
