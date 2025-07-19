<?php

namespace App\Http\Controllers;

use App\Models\Pratique;
use Illuminate\Http\Request;

class PratiqueController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Pratique::all();
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $pr = $request->validate([
            'etudiant_id' => 'required',
            'loisir_id' => 'required',
            'ordre_loisir' => 'required',
            'loisir_personalise' => 'required',
        ]);

        Pratique::create($pr);

        return $pr;

    }

    /**
     * Display the specified resource.
     */
    public function show(Pratique $pratique)
    {
        return $pratique;
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Pratique $pratique)
    {
        $pr = $request->validate([
            'etudiant_id' => 'required',
            'loisir_id' => 'required',
            'ordre_loisir' => 'required',
            'loisir_personalise' => 'required',
        ]);

        $pratique->update($pr);

        return $pr;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Pratique $pratique)
    {
        $pratique->delete();
        return ['message' => "pratique supprimé"];
    }
}
