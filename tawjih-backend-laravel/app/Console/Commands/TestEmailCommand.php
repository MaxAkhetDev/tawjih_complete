<?php

namespace App\Console\Commands;

use App\Mail\MessageNotification;
use App\Models\Message;
use App\Models\User;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class TestEmailCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'test:email {--email=test@example.com : Email de destination}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Tester l\'envoi d\'email avec Mailtrap';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('🚀 Test d\'envoi d\'email avec Mailtrap...');
        
        $emailTo = $this->option('email');
        
        try {
            // Créer des données de test
            $fakeMessage = new \App\Models\Message([
                'content' => 'Ceci est un message de test pour vérifier la configuration email avec Mailtrap.',
                'type' => 'private',
                'created_at' => now()
            ]);
            
            $fakeSender = new \App\Models\User([
                'first_name' => 'Test',
                'last_name' => 'Sender',
                'email' => 'sender@example.com'
            ]);
            
            $fakeReceiver = new \App\Models\User([
                'first_name' => 'Test',
                'last_name' => 'Receiver',
                'email' => $emailTo
            ]);
            
            // Envoyer l'email
            Mail::to($emailTo)->send(new \App\Mail\MessageNotification($fakeMessage, $fakeSender, $fakeReceiver));
            
            $this->info("✅ Email envoyé avec succès à: {$emailTo}");
            $this->info("📧 Vérifiez votre inbox Mailtrap: https://mailtrap.io/inboxes");
            $this->info("🔧 Configuration utilisée:");
            $this->line("   - MAIL_HOST: " . config('mail.mailers.smtp.host'));
            $this->line("   - MAIL_PORT: " . config('mail.mailers.smtp.port'));
            $this->line("   - MAIL_USERNAME: " . config('mail.mailers.smtp.username'));
            $this->line("   - MAIL_FROM: " . config('mail.from.address'));
            
        } catch (\Exception $e) {
            $this->error("❌ Erreur lors de l'envoi: " . $e->getMessage());
            $this->info("🔧 Vérifiez votre configuration MAIL dans .env");
            return 1;
        }
        
        return 0;
    }
}
