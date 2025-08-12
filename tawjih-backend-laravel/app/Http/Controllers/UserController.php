<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
   
{
     // Lister tous les conseillers (employee/secretaire)
    public function getConseillers()
    {
        $conseillers = User::role(['employee', 'secretaire'])->get();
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
        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name'  => 'required|string|max:255',
            'email'      => 'required|email|unique:users,email',
            'password'   => 'required|confirmed',
            'tel'        => 'required|string|max:30',
            'role'       => 'required|in:admin,employee,secretaire,etudiant',
        ]);

        $user = User::create([
            'first_name' => $validated['first_name'],
            'last_name'  => $validated['last_name'],
            'email'      => $validated['email'],
            'password'   => Hash::make($validated['password']),
            'tel'        => $validated['tel'],
        ]);

        // Assigner le rôle Spatie
        $user->assignRole($validated['role']);
        $user->refresh();

        return response()->json($user, 201);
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
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $us = $request->validate([
            'first_name' => 'sometimes|string',
            'last_name'  => 'sometimes|string',
            'email'      => 'sometimes|email|unique:users,email,' . $id,
            'tel'        => 'sometimes|string',
            'role'       => 'sometimes|in:admin,employee,secretaire,etudiant',
            'password'   => 'sometimes|confirmed',
        ]);

        if (isset($us['password'])) {
            $us['password'] = Hash::make($us['password']);
        }

        // If role provided, sync role via Spatie and remove from attributes
        if (isset($us['role'])) {
            $user->syncRoles([$us['role']]);
            unset($us['role']);
        }

        $user->update($us);
        $user->refresh();
        return response()->json($user);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }
        $user->delete();
        return response()->json(['message' => 'User deleted']);
    }
   
}
