<?php

namespace App\Http\Controllers;

use App\Models\Langue;
use Illuminate\Http\Request;

class LangueController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Langue::where("nom","!=","autre")->get();
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $lg=$request->validate(['nom'=>'required' ]);
        Langue::create($lg);
        return $lg;
    }

    /**
     * Display the specified resource.
     */
    public function show(Langue $langue)
    {
        return $langue;
    }

 

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Langue $langue)
    {
         $lg=$request->validate(['nom'=>'required' ]);
        $langue->update($lg);
        return $lg;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Langue $langue)
    {
        $langue->delete();
        return ['message' => "langue supprimé"];
    }
}
