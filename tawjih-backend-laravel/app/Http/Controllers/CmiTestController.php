<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CmiTestController extends Controller
{
    /**
     * Retour JSON lorsque CMI renvoie « succès »
     */
    public function ok(Request $request)
    {
        // Log côté serveur (facultatif)
        \Log::info('CMI OK', $request->all());

        return response()->json([
            'status'  => 'success',
            'message' => 'Paiement approuvé par CMI.',
            'data'    => $request->all(),   // tu filtres si besoin
        ]);
    }

    /**
     * Retour JSON lorsque CMI renvoie « échec »
     */
    public function fail(Request $request)
    {
        \Log::info('CMI FAIL', $request->all());

        return response()->json([
            'status'  => 'error',
            'message' => 'Paiement refusé ou annulé.',
            'data'    => $request->all(),   // tu filtres si besoin
        ], 422); // 422 pour « unprocessable entity »
    }
}