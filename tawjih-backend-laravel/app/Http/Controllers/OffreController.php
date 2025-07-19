<?php

namespace App\Http\Controllers;

use App\Models\Offre;
use Illuminate\Http\Request;

class OffreController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Offre::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $off = $request->validate([
            'titre'=>'required',
            'prix'=>'required',
            'avantage'=>'required',
            'description'=>'required',
            'user_id'=>'required',
        ]);

        Offre::create($off);
        return $off;
    }

    /**
     * Display the specified resource.
     */
    public function show(Offre $offre)
    {
        return $offre;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Offre $offre)
    {
        $off = $request->validate([
            'titre'=>'required',
            'prix'=>'required',
            'avantage'=>'required',
            'description'=>'required',
            'user_id'=>'required',
        ]);

        $offre->update($off);
        return $offre;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Offre $offre)
    {
        $offre->delete();
        // return ['message' => "offre supprimé"];
        return $offre;
    }
}
