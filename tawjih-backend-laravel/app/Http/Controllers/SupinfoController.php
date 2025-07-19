<?php

namespace App\Http\Controllers;

use App\Models\Certificat;
use App\Models\Langue;
use App\Models\Loisir;
use App\Models\Parle;
use App\Models\Pratique;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SupinfoController extends Controller
{
    public function store(Request $req)
    {
        $req->validate([
            "etudiant_id" => "required|exists:etudiants,id",
            "loisirs" => "required|array|min:1",
            "loisirs.*.loisir_id" => "required|exists:loisirs,id",
            "loisirs.*.range_loisir" => "required|integer|min:1",
            "langues" => "required|array|min:1",
            "langues.*.langue_id" => "required|exists:langues,id",
            "langues.*.range_langue" => "required|integer|min:1",
            // "loisir_personalise" => "sometimes|array",
            // "loisir_personalise.*.nom" => "required_with:loisir_personalise|string|max:255",
            // "langue_personalise" => "sometimes|array",
            // "langue_personalise.*.nom" => "required_with:langue_personalise|string|max:255",
            "diplomes" => "sometimes|array",
            "diplomes.*.nom" => "required_with:diplomes|string|max:255",
            "diplomes.*.domaine" => "required_with:diplomes|string|max:255",
            "prix" => "sometimes|array",
            "prix.*.nom" => "required_with:prix|string|max:255",
            "prix.*.domaine" => "required_with:prix|string|max:255",
        ]);

        DB::beginTransaction();
        try {
            // Delete previous info for the etudiant
            Pratique::where('etudiant_id', $req->etudiant_id)->forceDelete();
            Parle::where('etudiant_id', $req->etudiant_id)->forceDelete();
            Certificat::where('etudiant_id', $req->etudiant_id)->forceDelete();

            // Process standard loisirs
            foreach ($req->loisirs as $loisir) {
                Pratique::create([
                    'etudiant_id' => $req->etudiant_id,
                    'loisir_id' => $loisir['loisir_id'],
                    'ordre_loisir' => $loisir['range_loisir'],
                ]);
            }

            // Process standard langues
            foreach ($req->langues as $langue) {
                Parle::create([
                    'etudiant_id' => $req->etudiant_id,
                    'langue_id' => $langue['langue_id'],
                    'ordre_lang' => $langue['range_langue'],
                ]);
            }

            // Get the "autre" records
            // $autreLoisir = Loisir::where("nom_fr", "autre")->firstOrFail();
            // $autreLangue = Langue::where("nom", "autre")->firstOrFail();

            // // Process personalized loisirs if any
            // if ($req->has('loisir_personalise')) {
            //     $startOrder = count($req->loisirs) + 1;
            //     foreach ($req->loisir_personalise as $index => $personalized) {
            //         Pratique::create([
            //             'etudiant_id' => $req->etudiant_id,
            //             'loisir_id' => $autreLoisir->id,
            //             'ordre_loisir' => $startOrder + $index,
            //             'loisir_personalise' => $personalized['nom'],
            //         ]);
            //     }
            // }

            // // Process personalized langues if any
            // if ($req->has('langue_personalise')) {
            //     $startOrder = count($req->langues) + 1;
            //     foreach ($req->langue_personalise as $index => $personalized) {
            //         Parle::create([
            //             'etudiant_id' => $req->etudiant_id,
            //             'langue_id' => $autreLangue->id,
            //             'ordre_lang' => $startOrder + $index,
            //             'lang_perso' => $personalized['nom'],
            //         ]);
            //     }
            // }

            // Process diplomas if any
            if ($req->has('diplomes')) {
                foreach ($req->diplomes as $diplome) {
                    Certificat::create([
                        'etudiant_id' => $req->etudiant_id,
                        'nom' => $diplome['nom'],
                        'domaine' => $diplome['domaine'],
                        'type' => "diplome",
                    ]);
                }
            }

            // Process awards/prizes if any
            if ($req->has('prix')) {
                foreach ($req->prix as $prix) {
                    Certificat::create([
                        'etudiant_id' => $req->etudiant_id,
                        'nom' => $prix['nom'],
                        'domaine' => $prix['domaine'],
                        'type' => "prix",
                    ]);
                }
            }

            DB::commit();

            // Return all infos for the etudiant
            $loisirs = Pratique::with('loisir')
                ->where('etudiant_id', $req->etudiant_id)
                ->get();
            $langues = Parle::with('langue')
                ->where('etudiant_id', $req->etudiant_id)
                ->get();
            $certificats = Certificat::where('etudiant_id', $req->etudiant_id)->get();

            // Separate diplomas and prizes in the response
            $diplomes = $certificats->where('type', 'diplome')->values();
            $prix = $certificats->where('type', 'prix')->values();

            return response()->json([
                'status' => true,
                'message' => "Informations supplémentaires ajoutées avec succès !",
                'supinfo' => [
                    'loisirs' => $loisirs,
                    'langues' => $langues,
                    'diplomes' => $diplomes,
                    'prix' => $prix,
                ]
            ], 200);

        } catch (\Throwable $th) {
            DB::rollBack();
            
            return response()->json([
                'status' => false,
                'message' => "Une erreur est survenue lors de l'enregistrement",
                'error' => $th->getMessage(),
            ], 400);
        }
    }

    public function getByEtudiantId($etudiant_id)
    {
        $loisirs = Pratique::with('loisir')
            ->where('etudiant_id', $etudiant_id)
            ->get();
        $langues = Parle::with('langue')
            ->where('etudiant_id', $etudiant_id)
            ->get();
        $certificats = Certificat::where('etudiant_id', $etudiant_id)->get();

        // Separate diplomas and prizes in the response
        $diplomes = $certificats->where('type', 'diplome')->values();
        $prix = $certificats->where('type', 'prix')->values();

        return response()->json([
            'status' => true,
            'supinfo' => [
                'loisirs' => $loisirs,
                'langues' => $langues,
                'diplomes' => $diplomes,
                'prix' => $prix,
            ]
        ], 200);
    }
}