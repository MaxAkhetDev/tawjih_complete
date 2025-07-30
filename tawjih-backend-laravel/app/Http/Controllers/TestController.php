<?php

namespace App\Http\Controllers;

use App\Models\Test;
// use App\Http\Requests\StoreTestRequest;
// use App\Http\Requests\UpdateTestRequest;
use Illuminate\Http\Request;

class TestController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Test::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $test = $request->validate([
            'nom' => 'required',
            'prenom' => 'required'
        ]);
        $created = Test::create($test);
        return response()->json($created);
    }

    /**
     * Display the specified resource.
     */
    public function show(Test $test)
    {
        return response()->json($test);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Test $test)
    {
        $ts = $request->validate([
            'nom' => 'required',
            'prenom' => 'required'
        ]);
        $test->update($ts);
        return response()->json($test);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Test $test)
    {
        $test->delete();
        return response()->json(['message' => "test supprimé"]);
    }
}
