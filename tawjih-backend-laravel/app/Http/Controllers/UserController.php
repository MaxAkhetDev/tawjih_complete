<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Http\Resources\UserProfileResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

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
            // Nouveaux champs optionnels
            'address'    => 'nullable|string|max:500',
            'profile_picture' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'status'     => 'nullable|in:active,inactive,pending',
            'position'   => 'nullable|string|max:255',
        ]);

        // Gestion de l'upload de la photo de profil
        $profilePicturePath = null;
        if ($request->hasFile('profile_picture')) {
            $fileName = 'profile_pictures/' . Str::random(20) . '.' . $request->file('profile_picture')->getClientOriginalExtension();
            $profilePicturePath = $request->file('profile_picture')->storeAs('profile_pictures', basename($fileName), 'public');
        }

        $user = User::create([
            'first_name' => $validated['first_name'],
            'last_name'  => $validated['last_name'],
            'email'      => $validated['email'],
            'password'   => Hash::make($validated['password']),
            'tel'        => $validated['tel'],
            'address'    => $validated['address'] ?? null,
            'profile_picture' => $profilePicturePath,
            'status'     => $validated['status'] ?? 'active',
            'position'   => $validated['position'] ?? null,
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
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }
        
        return new UserProfileResource($user);
    }

    /**
     * Get current user profile
     */
    public function profile(Request $request)
    {
        return new UserProfileResource($request->user());
    }

    /**
     * Update current user profile
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();
        
        $validated = $request->validate([
            'first_name' => 'sometimes|string|max:255',
            'last_name'  => 'sometimes|string|max:255',
            'email'      => 'sometimes|email|unique:users,email,' . $user->id,
            'tel'        => 'sometimes|string|max:30',
            'address'    => 'sometimes|nullable|string|max:500',
            'profile_picture' => 'sometimes|nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'position'   => 'sometimes|nullable|string|max:255',
            'password'   => 'sometimes|confirmed|min:8',
        ]);

        // Gestion de l'upload de la photo de profil
        if ($request->hasFile('profile_picture')) {
            // Supprimer l'ancienne photo si elle existe
            if ($user->profile_picture) {
                Storage::disk('public')->delete($user->profile_picture);
            }
            
            $fileName = 'profile_pictures/' . $user->id . '_' . Str::random(10) . '.' . $request->file('profile_picture')->getClientOriginalExtension();
            $validated['profile_picture'] = $request->file('profile_picture')->storeAs('profile_pictures', basename($fileName), 'public');
        }

        if (isset($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user->update($validated);
        
        return new UserProfileResource($user->fresh());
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
            // Nouveaux champs optionnels
            'address'    => 'sometimes|nullable|string|max:500',
            'profile_picture' => 'sometimes|nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'status'     => 'sometimes|nullable|in:active,inactive,pending',
            'position'   => 'sometimes|nullable|string|max:255',
        ]);

        // Gestion de l'upload de la photo de profil
        if ($request->hasFile('profile_picture')) {
            // Supprimer l'ancienne photo si elle existe
            if ($user->profile_picture) {
                Storage::disk('public')->delete($user->profile_picture);
            }
            
            $fileName = 'profile_pictures/' . $user->id . '_' . Str::random(10) . '.' . $request->file('profile_picture')->getClientOriginalExtension();
            $us['profile_picture'] = $request->file('profile_picture')->storeAs('profile_pictures', basename($fileName), 'public');
        }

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

    /**
     * Upload profile picture for a user
     */
    public function uploadProfilePicture(Request $request, string $id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        $request->validate([
            'profile_picture' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048', // Max 2MB
        ]);

        // Supprimer l'ancienne photo si elle existe
        if ($user->profile_picture) {
            Storage::disk('public')->delete($user->profile_picture);
        }

        // Générer un nom unique pour le fichier
        $fileName = 'profile_pictures/' . $user->id . '_' . Str::random(10) . '.' . $request->file('profile_picture')->getClientOriginalExtension();
        
        // Stocker le fichier
        $path = $request->file('profile_picture')->storeAs('profile_pictures', basename($fileName), 'public');

        // Mettre à jour l'utilisateur avec le nouveau chemin
        $user->update(['profile_picture' => $path]);

        return response()->json([
            'message' => 'Profile picture uploaded successfully',
            'profile_picture_url' => asset('storage/' . $path),
            'user' => new UserProfileResource($user)
        ]);
    }

    /**
     * Delete profile picture for a user
     */
    public function deleteProfilePicture(string $id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json(['message' => 'User not found'], 404);
        }

        if ($user->profile_picture) {
            Storage::disk('public')->delete($user->profile_picture);
            $user->update(['profile_picture' => null]);
        }

        return response()->json([
            'message' => 'Profile picture deleted successfully',
            'user' => new UserProfileResource($user)
        ]);
    }
   
}
