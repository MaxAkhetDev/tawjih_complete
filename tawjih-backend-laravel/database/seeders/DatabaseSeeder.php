<?php

namespace Database\Seeders;

use App\Models\Branche;
use App\Models\Certificat;
use App\Models\Langue;
use App\Models\Loisir;
use App\Models\Option;
use App\Models\Parentmp;
use App\Models\Test;
use App\Models\Tuteur;
use App\Models\Universite;
use App\Models\User;
use App\Models\Ville;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {

        $this->call([
            RolePermissionsSeeder::class,
            UniversiteSeeder::class,
        ]);
        // User::factory(10)->create();
        // Ville::factory(20)->create();
        // Langue::create(['nom' => 'fr']);
        // Langue::create(['nom' => 'ar']);
        // Langue::create(['nom' => 'ang']);
        // Langue::create(['nom' => 'esp']);
        // Langue::create(['nom' => 'alm']);
        // Langue::create(['nom' => 'ita']);
        // Langue::create(['nom' => 'autre']);

        // Loisir::create(['nom_fr' => 'sport', 'nom_ar' => 'الرياضة']);
        // Loisir::create(['nom_fr' => 'Culture et Art', 'nom_ar' => 'الثقافةوالفن']);
        // Loisir::create(['nom_fr' => 'Lecture', 'nom_ar' => 'المطالعة']);
        // Loisir::create(['nom_fr' => 'Sciences et Technologies', 'nom_ar' => 'العلوم والتقنيات']);
        // Loisir::create(['nom_fr' => 'Recherche Scientifiques', 'nom_ar' => 'البحث العلمي']);
        // Loisir::create(['nom_fr' => 'Sorties', 'nom_ar' => 'الخرجات']);
        // Loisir::create(['nom_fr' => 'Creativité', 'nom_ar' => 'الإبداع']);
        // Loisir::create(['nom_fr' => 'Dessin', 'nom_ar' => 'الرسم']);
        // Loisir::create(['nom_fr' => 'Voyager', 'nom_ar' => 'السفر']);
        // Loisir::create(['nom_fr' => 'Musique', 'nom_ar' => 'الموسيقى']);
        // Loisir::create(['nom_fr' => 'Protection environnement', 'nom_ar' => 'حمايةالبيئة']);
        // Loisir::create(['nom_fr' => 'Théatre', 'nom_ar' => 'المسرح']);
        // Loisir::create(['nom_fr' => 'Presse et Medias', 'nom_ar' => 'الصحافة واإلعالم ']);
        // Loisir::create(['nom_fr' => 'autre', 'nom_ar' => 'اهتمامات أخرى']);

        // Parentmp::factory()->create([
        //     'parent_vivant' => true,
        //     'type' => 'parent',
        //     'nom' => 'Dupont',
        //     'nom_arb' => 'دوبونت',
        //     'cin' => 'AB123456',
        //     'profession' => 'Ingénieur',
        //     'ville_ar' => 'الدار البيضاء',
        //     'profession_arb' => 'مهندس',
        //     'tel' => '0612345678',
        //     'email' => 'dupont@example.com',
        //     'lieu_travail' => 'Casablanca',
        //     'lieu_arb' => 'الدار البيضاء',
        //     'date_naiss' => '1980-05-15',
        //     'tuteur' => 'Jean Dupont'

        // ]);

        // Tuteur::factory()->create([
        //     'relation' => 'Père',
        //     'nom' => 'Benali',
        //     'nom_arb' => 'بنعلي',
        //     'prenom' => 'Mohamed',
        //     'prenom_arb' => 'محمد',
        //     'cin' => 'EA123456',
        //     'profession_arb' => 'مهندس',
        //     'profession_fr' => 'Ingénieur',
        //     'ville_ar' => 'الدار البيضاء',
        //     'ville_fr' => 'Casablanca',
        //     'tel' => '0612345678',
        //     'email' => 'mohamed.benali@example.com',
        //     'lieu_travail_fr' => 'OCP Group',
        //     'lieu_travail_arb' => 'المجمع الشريف للفوسفاط',
        //     'date_naiss' => '1980-05-15',
        // ]);


        // Ville::create([
        //     'nom_fr' => 'Casablanca',
        //     'nom_ar' => 'الدار البيضاء',
        //     'region_fr' => 'Casablanca-Settat',
        //     'region_ar' => 'الدار البيضاء-سطات',
        //     'pays_fr' => 'Maroc',
        //     'pays_ar' => 'المغرب'
        // ]);
        // Certificat::factory()->create([
        //     'nom' => 'Certificat en Développement Web Full Stack',
        //     'type' => 'Professionnel',
        //     'domaine' => 'Informatique'
        // ]);


        // Branche::factory()->create([
        // 'nom_ar' => 'إدارة الأعمال',
        // 'nom_fr' => 'Gestion des entreprises',
        // 'description_ar' => 'دراسة مبادئ الإدارة والاقتصاد والتسويق',
        // 'description_fr' => 'Étude des principes de gestion, économie et marketing',
        // 'niveau' => 'Licence',
        // 'domaine_ar' => 'العلوم الاقتصادية',
        // 'domaine_fr' => 'Sciences économiques',
        // 'spacialite_ar' => 'التسويق الرقمي',
        // 'spacialite_fr' => 'Marketing digital'
        // ]);
     
        
        // Universite::factory()->create([
        //     'nom_fr' => 'Classes Préparatoires aux Grandes Écoles',
        //     'abr' => 'CPGE',
        //     'nom_ar' => 'الأقسام التحضيرية للمدارس العليا',
        //     'duree_formation' => 2 ,
        //     'tarif' => '1000',
        //     'internat' => 1,
        //     'status' => 'public',
        //     'tel' => '0222547890',
        //     'email' => 'cpgecasa@gmail.com',
        // ]);

        // Option::create([
        //     'ville_id'=>1,
        //     'universite_id'=>1,
        //     'branche_id'=>2
        // ]);
    }
}
