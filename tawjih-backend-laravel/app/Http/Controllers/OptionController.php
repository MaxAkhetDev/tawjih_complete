<?php

namespace App\Http\Controllers;

use App\Models\Option;
use App\Models\Universite;
use Illuminate\Http\Request;

class OptionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // return Option::all();
        $options = Option::with(['ville', 'universite', 'branche'])->get();

        // $options = Option::selectRaw('universites.nom_fr as universite, villes.nom_fr as ville, COUNT(options.id) as total_options')
        //     ->join('universites', 'options.universite_id', '=', 'universites.id')
        //     ->join('villes', 'options.ville_id', '=', 'villes.id')
        //     ->groupBy('universites.nom_fr', 'villes.nom_fr')
        //     ->get();

        // $universites = Universite::with(['options.ville', 'options.branche'])->get();


        return response()->json($options);
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $opt = $request->validate([
            'ville_id' => 'required',
            'universite_id' => 'required',
            'branche_id' => 'required',
        ]);
        $option = Option::create($opt);
        return response()->json($option, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Option $option)
    {
        return $option;
    }



    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Option $option)
    {
        $opt = $request->validate([

            'ville_id' => 'required',
            'universite_id' => 'required',
            'branche_id' => 'required',
        ]);

        $option->update($opt);
        return response()->json($option);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Option $option)
    {
        $option->delete();
        return response()->json(['message' => "option supprimé"]);
    }
}
