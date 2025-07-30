<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
   
{
     // Lister tous les conseillers (employee/secretaire)
    public function getConseillers()
    {
        $conseillers = User::whereIn('role', ['employee', 'secretaire'])->get();
        return response()->json(['conseillers' => $conseillers]);
    }
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(User::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $user = User::find($id);
        $us = $request->validate([
            'first_name'=>'bail|required',
            'last_name'=>'bail|required',
            'email'=>'bail|required|email',
            'tel'=>'bail|required',
            'role'=>'bail|required',
            'password'=>'bail|required|confirmed',
        ]);
        $user->update($us);
        return response()->json($user);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $user = User::find($id);
        $user->delete();
        return response()->json(['message' => 'User deleted']);
    }
   
}
