<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use App\Models\Etudiant;
use App\Notifications\ProfileCompletionReminderNotification;

class SendProfileCompletionReminders extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'reminders:profile-completion';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Envoie des rappels aux étudiants pour compléter leur profil';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Envoi des rappels de complétion de profil...');

        $students = User::role('etudiant')->with('etudiant')->get();
        $sentCount = 0;

        foreach ($students as $student) {
            if ($student->etudiant) {
                // Calculer le pourcentage de complétion
                $completionPercentage = $this->calculateCompletionPercentage($student->etudiant);
                
                // Envoyer un rappel si le profil est incomplet (moins de 80%)
                if ($completionPercentage < 80) {
                    $student->notify(new ProfileCompletionReminderNotification($completionPercentage));
                    $sentCount++;
                }
            }
        }

        $this->info("Rappels envoyés à {$sentCount} étudiants.");
    }

    private function calculateCompletionPercentage($etudiant)
    {
        $totalFields = 0;
        $completedFields = 0;

        // Vérifier les champs de base
        $baseFields = ['nom', 'prenom', 'nom_ar', 'prenom_ar'];
        foreach ($baseFields as $field) {
            $totalFields++;
            if (!empty($etudiant->$field)) {
                $completedFields++;
            }
        }

        // Vérifier les relations
        $totalFields++; // parents
        if ($etudiant->parents()->exists()) {
            $completedFields++;
        }

        $totalFields++; // tuteur
        if ($etudiant->tuteur_id) {
            $completedFields++;
        }

        $totalFields++; // baccalaureat
        if ($etudiant->baccalaureat()->exists()) {
            $completedFields++;
        }

        return round(($completedFields / $totalFields) * 100, 1);
    }
}
