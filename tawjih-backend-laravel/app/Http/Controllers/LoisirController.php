<?php

namespace App\Http\Controllers;

use App\Models\Loisir;
use Illuminate\Http\Request;

class LoisirController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {

        return Loisir::where("nom_fr","!=","autre")->get();
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $ls = $request->validate([
            'nom_ar' => 'required',
            'nom_fr' => 'required'
        ]);
        Loisir::create($ls);
        return $ls;
    }

    /**
     * Display the specified resource.
     */
    public function show(Loisir $loisir)
    {
        return $loisir;
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Loisir $loisir)
    {
        $ls = $request->validate([
            'nom_ar' => 'required',
            'nom_fr' => 'required'
        ]);
        $loisir->update($ls);
        return $ls;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Loisir $loisir)
    {
        $loisir->delete();
        return ['message' => "loisir supprimé"];
    }
}
