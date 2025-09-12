<?php

namespace App\Http\Controllers;

use App\Models\Assignation;
use App\Services\AdminNotificationService;
use Illuminate\Http\Request;

class AssignationController extends Controller
{
    public function index()
    {
        return Assignation::with(['etudiant', 'conseiller'])->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'etudiant_id' => 'required|exists:etudiants,id',
            'conseiller_id' => 'required|exists:users,id',
            'date_fin_assignation' => 'nullable|date',
        ]);

        // Mettre la date du jour pour date_debut_assignation
        $data['date_debut_assignation'] = now();
        $data['etat'] = true;

        // Mettre à jour le conseiller_id de l'étudiant
        $etudiant = \App\Models\Etudiant::findOrFail($data['etudiant_id']);
        $conseiller = \App\Models\User::findOrFail($data['conseiller_id']);
        
        $etudiant->conseiller_id = $data['conseiller_id'];
        $etudiant->save();

        // Désactiver l'ancienne assignation active (si elle existe)
        $ancienneAssignation = Assignation::where('etudiant_id', $data['etudiant_id'])
            ->where('etat', true)
            ->orderByDesc('date_debut_assignation')
            ->first();
        if ($ancienneAssignation) {
            $ancienneAssignation->date_fin_assignation = now();
            $ancienneAssignation->etat = false;
            $ancienneAssignation->save();
        }

        $assignation = Assignation::create($data);
        
        // Notifier le conseiller assigné ET les admins
        AdminNotificationService::conseillerAssigned(
            $request->user(),
            $etudiant,
            $conseiller,
            [
                'conseiller_name' => $conseiller->first_name . ' ' . $conseiller->last_name,
                'assigned_by_role' => $request->user()->getRoleNames()->first(),
                'assignation_id' => $assignation->id,
                'date_debut' => $assignation->date_debut_assignation->format('Y-m-d H:i:s'),
                'date_fin' => $assignation->date_fin_assignation?->format('Y-m-d H:i:s')
            ]
        );
        
        return response()->json($assignation->load(['etudiant', 'conseiller']), 201);
    }

    /**
     * Retourne l'assignation active d'un étudiant
     */
    public function activeByEtudiant($etudiant_id)
    {
        $assignation = Assignation::where('etudiant_id', $etudiant_id)
            ->where('etat', true)
            ->with(['etudiant', 'conseiller'])
            ->first();
        if (!$assignation) {
            return response()->json(['message' => 'Aucune assignation active'], 404);
        }
        return response()->json($assignation);
    }

    // Récupérer le conseiller actuel d'un étudiant
    public function conseillerActuel($etudiant_id)
    {
        $assignation = Assignation::where('etudiant_id', $etudiant_id)
            ->where('etat', true)
            ->with('conseiller')
            ->first();

        if (!$assignation) {
            return response()->json(['message' => 'Aucun conseiller assigné'], 404);
        }
        return response()->json($assignation->conseiller);
    }

    // Récupérer tous les étudiants d'un conseiller
    public function etudiantsDuConseiller($conseiller_id)
    {
        $assignations = Assignation::where('conseiller_id', $conseiller_id)
            ->where('etat', true)
            ->with('etudiant')
            ->get();

        $etudiants = $assignations->pluck('etudiant');
        return response()->json($etudiants);
    }

    public function show($id)
    {
        return Assignation::with(['etudiant', 'conseiller'])->findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $assignation = Assignation::findOrFail($id);
        $data = $request->validate([
            'conseiller_id' => 'sometimes|exists:users,id',
            'date_debut_assignation' => 'sometimes|date',
            'date_fin_assignation' => 'nullable|date',
            'etat' => 'sometimes|boolean',
        ]);
        $assignation->update($data);
        return response()->json($assignation->load(['etudiant', 'conseiller']));
    }

    public function destroy($id)
    {
        $assignation = Assignation::findOrFail($id);
        $assignation->delete();
        return response()->json(['message' => 'Assignation supprimée']);
    }
}
