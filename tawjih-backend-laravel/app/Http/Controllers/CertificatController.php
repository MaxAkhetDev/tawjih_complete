<?php

namespace App\Http\Controllers;

use App\Models\Certificat;
use App\Models\Etudiant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CertificatController extends Controller
{
    /**
     * Display a listing of the resource with optional filters.
     * - Admin/employee/secretaire see all
     * - Others see only their own certificats
     */
    public function index(Request $request)
    {
        $user = $request->user();
        $query = Certificat::query();

        $isStaff = $user && ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire'));

        if (!$isStaff) {
            $etudiant = Etudiant::where('user_id', $user->id)->first();
            if (!$etudiant) {
                return response()->json([]);
            }
            $query->where('etudiant_id', $etudiant->id);
        }

        $query = $this->applyFilters($query, $request);

        return response()->json($query->latest()->get());
    }

    /**
     * Store a newly created resource in storage.
     * Accepts multipart form-data (optional fichier).
     */
    public function store(Request $request)
    {
        $user = $request->user();
        $isStaff = $user && ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire'));

        $rules = [
            'nom' => 'required|string|max:255',
            'type' => 'required|string|in:Langue,Technique,Académique,Professionnel',
            'score' => 'nullable|string|max:255',
            'date_obtention' => 'required|date',
            'organisme' => 'required|string|max:255',
            'fichier' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:5120',
            'commentaire' => 'nullable|string',
        ];
        if ($isStaff) {
            $rules['etudiant_id'] = 'required|integer|exists:etudiants,id';
        }

        $validated = $request->validate($rules);

        if (!$isStaff) {
            $etudiant = Etudiant::where('user_id', $user->id)->first();
            if (!$etudiant) {
                return response()->json(['message' => 'Etudiant non trouvé pour cet utilisateur'], 404);
            }
            $validated['etudiant_id'] = $etudiant->id;
        }

        // default statut
        $validated['statut'] = 'En attente';

        if ($request->hasFile('fichier')) {
            $path = Storage::disk('public')->putFile('certificats', $request->file('fichier'));
            $validated['fichier'] = $path;
        }

        $certificat = Certificat::create($validated);

        return response()->json($certificat, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, Certificat $certificat)
    {
        if (!$this->canAccess($request->user(), $certificat)) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        return response()->json($certificat);
    }

    /**
     * Update the specified resource in storage.
     * Accepts multipart form-data (optional fichier).
     */
    public function update(Request $request, Certificat $certificat)
    {
        if (!$this->canAccess($request->user(), $certificat)) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }

        $validated = $request->validate([
            'nom' => 'sometimes|required|string|max:255',
            'type' => 'sometimes|required|string|in:Langue,Technique,Académique,Professionnel',
            'score' => 'nullable|string|max:255',
            'date_obtention' => 'sometimes|required|date',
            'organisme' => 'sometimes|required|string|max:255',
            'fichier' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:5120',
            'commentaire' => 'nullable|string',
        ]);

        if ($request->hasFile('fichier')) {
            // delete old file if exists
            if ($certificat->fichier) {
                Storage::disk('public')->delete($certificat->fichier);
            }
            $path = Storage::disk('public')->putFile('certificats', $request->file('fichier'));
            $validated['fichier'] = $path;
        }

        $certificat->update($validated);

        return response()->json($certificat);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Certificat $certificat)
    {
        if (!$this->canAccess($request->user(), $certificat)) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        if ($certificat->fichier) {
            Storage::disk('public')->delete($certificat->fichier);
        }
        $certificat->delete();
        return response()->json(['message' => 'Certificat supprimé']);
    }

    /**
     * Admin: get certificats by etudiant id
     */
    public function getByEtudiant(Request $request, $etudiantId)
    {
        $user = $request->user();
        if (!($user && ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire')))) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        $query = Certificat::where('etudiant_id', $etudiantId);
        $query = $this->applyFilters($query, $request);
        return response()->json($query->latest()->get());
    }

    /**
     * Admin: update statut (Vérifié | Rejeté) and optional commentaire_admin
     */
    public function updateStatut(Request $request, Certificat $certificat)
    {
        $user = $request->user();
        if (!($user && ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire')))) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        $data = $request->validate([
            'statut' => 'required|in:Vérifié,Rejeté',
            'commentaire_admin' => 'nullable|string',
        ]);
        $certificat->update($data);
        return response()->json($certificat);
    }

    /**
     * Download the attached file for a certificat
     */
    public function downloadFile(Request $request, Certificat $certificat)
    {
        if (!$this->canAccess($request->user(), $certificat)) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        if (!$certificat->fichier || !Storage::disk('public')->exists($certificat->fichier)) {
            return response()->json(['message' => 'Fichier introuvable'], 404);
        }
        // Build absolute path and return as download response to avoid calling Storage::download()
        $fullPath = storage_path('app/public/' . ltrim($certificat->fichier, '/'));
        return response()->download($fullPath, basename($certificat->fichier));
    }

    /**
     * Admin: global statistics
     */
    public function getStats(Request $request)
    {
        $user = $request->user();
        if (!($user && ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire')))) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        $base = Certificat::query();
        $total = (clone $base)->count();
        $enAttente = (clone $base)->where('statut', 'En attente')->count();
        $verifies = (clone $base)->where('statut', 'Vérifié')->count();
        $rejetes = (clone $base)->where('statut', 'Rejeté')->count();

        $parType = (clone $base)->selectRaw('type, COUNT(*) as total')->groupBy('type')->pluck('total', 'type');
        $parOrganisme = (clone $base)->selectRaw('organisme, COUNT(*) as total')->groupBy('organisme')->pluck('total', 'organisme');

        return response()->json([
            'total' => $total,
            'en_attente' => $enAttente,
            'verifies' => $verifies,
            'rejetes' => $rejetes,
            'par_type' => $parType,
            'par_organisme' => $parOrganisme,
        ]);
    }

    /**
     * Admin: batch validate/reject certificats
     */
    public function validateBatch(Request $request)
    {
        $user = $request->user();
        if (!($user && ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire')))) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        $data = $request->validate([
            'certificat_ids' => 'required|array',
            'certificat_ids.*' => 'integer|exists:certificats,id',
            'statut' => 'required|in:Vérifié,Rejeté',
            'commentaire_admin' => 'nullable|string',
        ]);

        Certificat::whereIn('id', $data['certificat_ids'])->update([
            'statut' => $data['statut'],
            'commentaire_admin' => $data['commentaire_admin'] ?? null,
        ]);

        return response()->json(['message' => 'Mise à jour en lot effectuée']);
    }

    /**
     * Admin: export certificats as CSV (format=excel) or return 400 for unsupported pdf
     */
    public function export(Request $request)
    {
        $user = $request->user();
        if (!($user && ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire')))) {
            return response()->json(['message' => 'Non autorisé'], 403);
        }
        $format = $request->get('format', 'excel');

        $query = $this->applyFilters(Certificat::query(), $request);
        $rows = $query->orderBy('date_obtention', 'desc')->get();

        if ($format === 'pdf') {
            return response()->json(['message' => 'Export PDF non pris en charge'], 400);
        }

        $headers = [
            'Content-Type' => 'text/csv; charset=UTF-8',
            'Content-Disposition' => 'attachment; filename=certificats_' . now()->format('Ymd_His') . '.csv',
        ];

        $callback = function () use ($rows) {
            $handle = fopen('php://output', 'w');
            // UTF-8 BOM for Excel compatibility
            fprintf($handle, chr(0xEF) . chr(0xBB) . chr(0xBF));
            fputcsv($handle, ['ID', 'Etudiant ID', 'Nom', 'Type', 'Score', 'Date obtention', 'Organisme', 'Statut', 'Commentaire admin', 'Créé le', 'MAJ le']);
            foreach ($rows as $r) {
                fputcsv($handle, [
                    $r->id,
                    $r->etudiant_id,
                    $r->nom,
                    $r->type,
                    $r->score,
                    optional($r->date_obtention)->format('Y-m-d'),
                    $r->organisme,
                    $r->statut,
                    $r->commentaire_admin,
                    optional($r->created_at)->format('Y-m-d H:i:s'),
                    optional($r->updated_at)->format('Y-m-d H:i:s'),
                ]);
            }
            fclose($handle);
        };

        return response()->stream($callback, 200, $headers);
    }

    // ----------------- helpers -----------------

    protected function canAccess($user, Certificat $certificat): bool
    {
        if (!$user) return false;
        if ($user->hasRole('admin') || $user->hasRole('employee') || $user->hasRole('secretaire')) return true;
        $etudiant = Etudiant::where('user_id', $user->id)->first();
        return $etudiant && $etudiant->id === (int) $certificat->etudiant_id;
    }

    protected function applyFilters($query, Request $request)
    {
        if ($type = $request->get('type')) {
            $query->where('type', $type);
        }
        if ($statut = $request->get('statut')) {
            $query->where('statut', $statut);
        }
        if ($organisme = $request->get('organisme')) {
            $query->where('organisme', 'like', "%{$organisme}%");
        }
        if ($etudiantId = $request->get('etudiant_id')) {
            $query->where('etudiant_id', $etudiantId);
        }
        if ($debut = $request->get('date_debut')) {
            $query->whereDate('date_obtention', '>=', $debut);
        }
        if ($fin = $request->get('date_fin')) {
            $query->whereDate('date_obtention', '<=', $fin);
        }
        return $query;
    }
}
