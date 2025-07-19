<?php

namespace App\Http\Controllers;

use App\Models\Certificat;

use Illuminate\Http\Request;

class CertificatController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Certificat::all();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $cr = $request->validate([
            'nom'=>'required',
            'type'=>'required',
            'domaine'=>'required',
        ]);

        Certificat::create($cr);

        return $cr;
    }

    /**
     * Display the specified resource.
     */
    public function show(Certificat $certificat)
    {
        return $certificat;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Certificat $certificat)
    {
        $cr = $request->validate([
            'nom'=>'required',
            'type'=>'required',
            'domaine'=>'required',
        ]);

        $certificat->update($cr);

        return $cr;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Certificat $certificat)
    {
        $certificat->delete();
        return ['message' => "certifcat supprimée"];
   
    }
}
