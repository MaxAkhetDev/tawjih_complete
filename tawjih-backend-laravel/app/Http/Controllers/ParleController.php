<?php

namespace App\Http\Controllers;

use App\Models\Parle;
use Illuminate\Http\Request;

class ParleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Parle::all());
    }



    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $prl = $request->validate([
            'etudiant_id' => 'required',
            'langue_id' => 'required',
            'ordre_lang' => 'required',
        ]);
        $created = Parle::create($prl);
        return response()->json($created);
    }

    /**
     * Display the specified resource.
     */
    public function show(Parle $parle)
    {
        return response()->json($parle);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Parle $parle)
    {
        $prl = $request->validate([
            'etudiant_id' => 'required',
            'langue_id' => 'required',
            'ordre_lang' => 'required',
        ]);
        $parle->update($prl);
        return response()->json($parle);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Parle $parle)
    {
        $parle->delete();
        return response()->json(['message' => "parle supprimé"]);
    }
}
