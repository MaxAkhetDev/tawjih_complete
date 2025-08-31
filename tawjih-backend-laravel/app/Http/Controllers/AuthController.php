<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Abonnement;
use App\Http\Resources\UserProfileResource;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // Register & return token
    public function register(Request $req)
    {
        $validated = $req->validate([
            'first_name' => 'required|max:255',
            'last_name' => 'required|max:255',
            'email' => 'required|email|unique:users',
            'password' => 'required|confirmed',
            'tel' => 'required|max:30',
            'role' => 'required|in:admin,employee,secretaire,etudiant',
            // Nouveaux champs optionnels
            'address' => 'nullable|string|max:500',
            'profile_picture' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'status' => 'nullable|in:active,inactive,pending',
            'position' => 'nullable|string|max:255',
        ]);

        // Gestion de l'upload de la photo de profil
        $profilePicturePath = null;
        if ($req->hasFile('profile_picture')) {
            $fileName = 'profile_pictures/' . \Illuminate\Support\Str::random(20) . '.' . $req->file('profile_picture')->getClientOriginalExtension();
            $profilePicturePath = $req->file('profile_picture')->storeAs('profile_pictures', basename($fileName), 'public');
        }

        $user = User::create([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'email' => $validated['email'],
            'password' => Hash::make($validated['password']), // Hash explicite
            'tel' => $validated['tel'],
            'address' => $validated['address'] ?? null,
            'profile_picture' => $profilePicturePath,
            'status' => $validated['status'] ?? 'active',
            'position' => $validated['position'] ?? null,
            // no legacy 'role' column
        ]);

        // Assigner le rôle Spatie à l'utilisateur
        $user->assignRole($validated['role']);

        $token = $user->createToken('auth_token')->plainTextToken;

        // Ajout des champs hasActiveSubscription et hasCompletedInscriptions si étudiant
        $userArr = $user->toArray();
        if ($user->hasRole('etudiant')) {
            $etudiant = $user->etudiant;
            $hasActive = false;
            $hasCompleted = false;
            if ($etudiant) {
                $hasActive = Abonnement::where('etudiant_id', $etudiant->id)
                    ->where('status', 'actif')
                    ->exists();
                // Vérification de la complétion de l'inscription (exemple: bac, releve, etc.)
                $hasCompleted = !empty($etudiant->bac) && !empty($etudiant->releve);
            }
            $userArr['hasActiveSubscription'] = $hasActive;
            $userArr['hasCompletedInscriptions'] = $hasCompleted;
        }
        return response()->json([
            'user' => $userArr,
            'token' => $token,
        ], 201);
    }

    // Login & return token (version corrigée)
    public function login(Request $req)
    {
        $credentials = $req->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $credentials['email'])->first();

        // Vérification améliorée avec conversion explicite
        if (!$user || !Hash::check($credentials['password'], (string) $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        // Mettre à jour le last_login
        $user->updateLastLogin();

        $token = $user->createToken('auth_token')->plainTextToken;

        // Ajout des champs hasActiveSubscription et hasCompletedInscriptions si étudiant
        $userArr = $user->toArray();
        if ($user->hasRole('etudiant')) {
            $etudiant = $user->etudiant;
            $hasActive = false;
            $hasCompleted = false;
            if ($etudiant) {
                $hasActive = Abonnement::where('etudiant_id', $etudiant->id)
                    ->where('status', 'actif')
                    ->exists();
                $hasCompleted = !empty($etudiant->bac) && !empty($etudiant->releve);
            }
            $userArr['hasActiveSubscription'] = $hasActive;
            $userArr['hasCompletedInscriptions'] = $hasCompleted;
        }
        return response()->json([
            'user' => $userArr,
            'token' => $token,
        ]);
    }

    // Logout & revoke current token
    public function logout(Request $req)
    {
        $req->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Logged out successfully',
        ]);
    }

    // Get authenticated user
    public function me(Request $req)
    {
        $user = $req->user();
        $userArr = $user->toArray();
        if ($user->hasRole('etudiant')) {
            $etudiant = $user->etudiant;
            $hasActive = false;
            $hasCompleted = false;
            if ($etudiant) {
                $hasActive = Abonnement::where('etudiant_id', $etudiant->id)
                    ->where('status', 'actif')
                    ->exists();
                $hasCompleted = !empty($etudiant->bac) && !empty($etudiant->releve);
            }
            $userArr['hasActiveSubscription'] = $hasActive;
            $userArr['hasCompletedInscriptions'] = $hasCompleted;
        }
        return response()->json($userArr);
    }
}