<?php

namespace App\Http\Controllers;

use App\Models\Assignation;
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
        'date_debut_assignation' => 'required|date',
        'date_fin_assignation' => 'nullable|date',
    ]);

    $data['etat'] = true;
    $assignation = Assignation::create($data);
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
