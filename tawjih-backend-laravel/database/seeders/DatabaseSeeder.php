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
        Universite::factory()->create([
            'nom' => 'Écoles d Ingénieurs Post-CPGE',
            'abr' => 'APESA',
            'duree_formation' => '1 an',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale d Administration',
            'abr' => 'ENAM',
            'nom_ar' => 'المدرسة الوطنية للفلاحة بمكناس',     
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Facultés de medecine',
            'abr' => 'FMP',
            'nom_ar' => 'كليات الطب',     
            'duree_formation' => '6 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale Supérieure de Chimie de Kénitra',
            'abr' => 'ENSCK',
            'nom_ar' => 'المدرسة الوطنية العليا للكيمياء بالقنيطرة',
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale d Architecture',
            'abr' => 'ENA',
            'nom_ar' => 'المدرسة الوطنية للهندسة المعمارية',
            'duree_formation' => '6 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale Supérieure d Arts et Métiers',
            'abr' => 'ENSAM',
            'nom_ar' => 'المدرسة الوطنية العليا للفنون والمهن',
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale des Sciences Appliquées',
            'abr' => 'ENSA',
            'nom_ar'=>'المدرسة الوطنية للعلوم التطبيقية',
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale de Commerce et de Gestion',
            'abr' => 'ENCG', 
            'nom_ar'=>'المدرسة الوطنية للتجارة و التدبير',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Supérieur de Commerce et d Administration des Entreprises',
            'abr' => 'ISCAE',
            'nom_ar'=>'المعهد العالي للتجارة و إدارة المقاولات',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);

        Universite::factory()->create([
            'nom' => 'Faculté des Sciences et Techniques',
            'abr' => 'FST',
            'nom_ar'=>'كلية العلوم و التقنيات',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);

        Universite::factory()->create([
            'nom' => 'École Supérieure de Technologie)',
            'abr' => 'EST',
            'nom_ar'=>'المدرسة العليا للتكنولوجيا',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale Supérieure d Architecture',
            'abr' => 'ENSAD',
            'nom_ar'=>'المدرسة الوطنية العليا للهندسة المعمارية',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => ' Instituts Supérieurs des Professions Infirmières et Techniques de Santé',
            'abr' => 'ISPITS',
            'nom_ar'=>'المعاهد العليا لمهن التمريض والتقنيات الصحية',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Supérieur des Sciences de la Santé',
            'abr' => 'ISSS',
            'nom_ar'=>'المعهد العالي لعلوم الصحة',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut National dAménagement et d Urbanisme',
            'abr' => 'INAU',
            'nom_ar'=>'المعهد الوطني للتهيئة والتعمير',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut National des Sciences de l Archéologie et du Patrimoine',
            'abr' => 'INSAP',
            'nom_ar'=>'المعهد الوطني لعلوم الآثار والتراث',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => ' Institut Supérieur des Métiers de l Audiovisuel et du Cinéma',
            'abr' => 'ISMAC',
            'nom_ar'=>'المعهد العالي لمهن السمعي البصري والسينما',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Supérieur de l Information et de la Communication',
            'abr' => 'ISIC',
            'nom_ar'=>'المعهد العالي للإعلام والاتصال',  
            'duree_formation' => '3 Ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Supérieur de l Information Touristique et Technique',
            'abr' => 'ISITT',
            'nom_ar'=>'المعهد العالي للمعلوميات السياحية والتقنية',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
       
        Universite::factory()->create([
            'nom' => 'Institut National d Action Sociale',
            'abr' => 'INAS',
            'nom_ar'=>'المعهد الوطني للعمل الاجتماعي',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);

        Universite::factory()->create([
            'nom' => 'Institut des Sciences du Sport',
            'abr' => 'ENS',
            'nom_ar'=>'معهد علوم الرياضة',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => ' Institut Royal de Formation des Cadres de la Jeunesse et des Sports',
            'abr' => 'IRCJ',
            'nom_ar'=>'المعهد الملكي لتكوين أطر الشبيبة والرياضة',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Supérieur de Pêche Maritime',
            'abr' => 'ISPM',
            'nom_ar'=>'المعهد العالي للصيد البحري',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut National des Beaux-Arts de Tétouan',
            'abr' => 'INBAT',
            'nom_ar'=>'المعهد الوطني للفنون الجميلة بتطوان',  
            'duree_formation' => '4 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure des Beaux-Arts de Casablanca',
            'abr' => 'ESBA',
            'nom_ar'=>'المدرسة العليا للفنون الجميلة ',  
            'duree_formation' => '4 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Supérieur d Art Dramatique et d Animation Culturelle',
            'abr' => 'ISADAC',
            'nom_ar'=>'المعهد العالي للفن المسرحي والتنشيط الثقافي',  
            'duree_formation' => '4 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);


        Universite::factory()->create([
            'nom' => 'Institut Diplomatique pour les Carrières du Ministère des Affaires Étrangères',
            'abr' => 'IDHH',
            'nom_ar'=>'المعهد الدبلوماسي',  
            'duree_formation' => '4 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Mohammed VI des Lectures et Études Coraniques',
            'abr' => 'IMLEC',
            'nom_ar'=>'معهد محمد السادس للقراءات والدراسات القرآنية
',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Cycle Supérieur d Études Islamiques Al Ālimiyya - Université Al Quaraouiyine',
            'abr' => 'CSI',
            'nom_ar'=>'سلك العالمية العليا بجامع القرويين بفاس',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École des Sciences Islamiques de la Mosquée Hassan II',
            'nom_ar' => 'مدرسة العلوم الإسلامية التابعة لمسجد الحسن الثاني بالدار البيضاء',
            'abr'=>'ESIMH2 ',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure des Industries du Textile et Habillement',
            'abr' => 'ESITH',
            'nom_ar'=>'المدرسة العليا لصناعات النسيج والملبس',  
            'duree_formation' => '',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'

        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure de Création et de Mode de Casablanca',
            'abr' => 'ESCM',
            'nom_ar'=>'المدرسة العليا للإبداع والموضا بالدار البيضاء',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Licences Professionnelles dans les Établissements à Disciplines Multiples',
            'abr' => 'LPDM',
            'nom_ar'=>'الإجازات المهنية بالكليات متعددة التخصصات',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Faculté des Langues, Lettres et Arts Université Ibn Tofail, Kénitra',
            'abr' => 'FLAL',
            'nom_ar'=>' - جامعة ابن طفيل، القنيطرة كلية اللغات والآداب والفنون  ',  
            'duree_formation' => ' 3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Faculté des Sciences de l Éducation',
            'abr' => 'FSE',
            'nom_ar'=>'كلية علوم التربية ',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Normale Supérieure',
            'abr' => 'ENS',
            'nom_ar'=>'',  
            'duree_formation' => '3 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Diplôme Universitaire de Technologie',
            'abr' => 'DUT',
            'nom_ar'=>'الدبلوم الجامعي في التكنولوجيا',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);

        Universite::factory()->create([
            'nom' => 'Brevet de Technicien Supérieur ',
            'abr' => 'BTS',
            'nom_ar'=>'دبلوم تقني عالي',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut des Métiers de la Mode',
            'abr' => 'IMM',
            'nom_ar'=>'معهد مهن الموضة',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale d Agriculture de Touissit',
            'abr' => 'TOUISSIT',
            'nom_ar'=>'المدرسة الوطنية للفلاحة بتويسيت',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Spécialisé de Technologie Appliquée ',
            'abr' => 'ISTA',
            'nom_ar'=>'المعهد المتخصص في التكنولوجيا التطبيقية',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => ' Institut de Formation aux Techniques de l’Automobile et de l’Urbanisme',
            'abr' => ' IFTAU',
            'nom_ar'=>'معهد التكوين في تقنيات السيارات والعمران',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut de Formation aux Techniques des Sciences et Technologies de la Pêche',
            'abr' => 'IFTSTP',
            'nom_ar'=>'معهد التكوين في تقنيات علوم وتكنولوجيا الصيد البحري',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut de Formation aux Métiers de l’Industrie Automobile',
            'abr' => 'IFMIA',
            'nom_ar'=>' معهد التكوين في مهن صناعة السيارات  ',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => '',
            'status' => 'public'
        ]);

        Universite::factory()->create([
            'nom' => 'Institut de Formation aux Métiers de l Industie Automobile',
            'abr' => 'IFMEREE',
            'nom_ar'=>'كلية علوم التربية ',  
            'duree_formation' => '2 ans',
            'tarif' => '',
            'internat' => false,
            'status' => 'public'
        ]);
       
        Universite::factory()->create([
            'nom' => 'Université Mohmmed VI Polytechnique ',
            'abr' => 'UM6P',
            'nom_ar'=>'جامعة محمد السادس متعددة التخصصات التقنية',  
            'duree_formation' => '6 ans ',
            'tarif' => 'environ 50 000 à 150 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Internationale de Rabat',
            'abr' => 'UIR',
            'nom_ar'=>'الجامعة الدولية للرباط',  
            'duree_formation' => '6 ans',
            'tarif' => 'environ 40 000 à 10 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
     
        Universite::factory()->create([
            'nom' => 'Université Euromed de Fès',
            'abr' => 'EUROMED',
            'nom_ar'=>' جامعة يوروميد',  
            'duree_formation' => '6 ans',
            'tarif' => ' Environ 35 000 à 90 000 MAD/an.',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => ' Université AL AKHAWAYN',
            'abr' => 'AL AKHAWAYN',
            'nom_ar'=>'جامعة الأخوين ',  
            'duree_formation' => '4 ans',
            'tarif' => 'nviron 70 000 à 120 000 MAD/an ',
            'internat' =>true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Abulcasis des Sciences de la Santé',
            'abr' => 'ABULCASIS',
            'nom_ar' =>' جامعة أبو القاسم الزهراوي للعلوم الصحية',  
            'duree_formation' => '6 ans',
            'tarif' => 'Environ 60 000 à 150 000 MAD/an ',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Privée de Fès',
            'abr' => 'UPF',
            'nom_ar'=>'الجامعة الخاصة لفاس ',  
            'duree_formation' => '5 ans',
            'tarif' => 'environ 30 000 à 80 000 MAD/an ',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Privée de Marrakech',
            'abr' => 'UPM',
            'nom_ar'=>'الجامعة الخاصة لمراكش ',  
            'duree_formation' => '6 ans',
            'tarif' => 'Environ 25 000 à 70 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => ' Université Privée de Casablanca',
            'abr' => 'UPC',
            'nom_ar'=>' الجامعة الخاصة بالدار البيضاء',
            'duree_formation' => '3 ans',
            'tarif' => 'Environ 30 000 à 90 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Privée Senghor d Agadir ',
            'abr' => 'UPSA',
            'nom_ar'=>'الجامعة الخاصة سنغور بأكادير',  
            'duree_formation' => '',
            'tarif' => ' environ 25 000– 75 000 MAD/an',
            'internat' => false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' =>'Université Privée d Agadir',
            'abr' => 'UPA',
            'nom_ar'=>' الجامعة الخاصة بأكادير ',  
            'duree_formation' => '5 ans',
            'tarif' => 'environ 30 000 à 80 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Mohammed VI des Sciences de la Santé',
            'abr' => 'UM6SS',
            'nom_ar'=>'جامعة محمد السادس لعلوم الصحة ',  
            'duree_formation' => '6 ans',
            'tarif' =>' 90 000  – 120 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Internationale Universiapolis d Agadir',
            'abr' =>'Universiapolis',
            'nom_ar'=> 'يونيفرسابوليس الجامعة الدولية لأكادير',
            'duree_formation' => '4 ans',
            'tarif' => 'environ 35 000 à 90 000 MAD/an ',
            'internat' => false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' =>  'Université Polis',
            'abr' => 'U-POLIS',
            'nom_ar'=>' جامعة بوليس',  
            'duree_formation' => '3 ans ',
            'tarif' => ' environ 40 000 à 100 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Internationale de Casablanca ',
            'abr' => 'UIC',
            'nom_ar'=>' الجامعة الدولية بالدار البيضاء ',  
            'duree_formation' => '6 ans',
            'tarif' => ' environ 40 000 à 110 000 MAD/an',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École d’Architecture de Casablanca',
            'abr' => 'EAC',
            'nom_ar'=>'مدرسة الهندسة المعمارية بالدار البيضاء ',  
            'duree_formation' => '6 ans',
            'tarif' => ' environ 60 000 – 120 000 MAD/an',
            'internat' => false,
            'status' => 'privé'
        ]);
      
        Universite::factory()->create([
            'nom' => 'École de Commerce de Casablanca',
            'abr' => 'ECC',
            'nom_ar'=>' مدرسة التجارة بالدار البيضاء',  
            'duree_formation' => '6 ans',
            'tarif' => ' environ 45000 à 100000 MAD/AN',
            'internat' => false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure de Commerce d Agadir',
            'abr' => 'ESCA',
            'nom_ar'=>'المدرسة العليا للتجارة بأكادير ',  
            'duree_formation' => '5 ans',
            'tarif' => '35000 à 120000 MAD/AN',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Université Mundiapolis',
            'abr' => 'Mundiapolis',
            'nom_ar'=>' جامعة مونديابوليس',  
            'duree_formation' => '5 ans',
            'tarif' => ' environ 40 000 à 130000 MAD/AN',
            'internat' => false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Sup de Co Maroc ',
            'abr' => 'SUP DE CO',
            'nom_ar'=>'سوب دي كو المغرب ',  
            'duree_formation' => '5 ans',
            'tarif' => '50 000 à 130000 MAD/AN',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure de Technologie, d Économie et de Management',
            'abr' => 'ESTEM',
            'nom_ar'=>' المدرسة العليا للتكنولوجيا والاقتصاد والتدبير',  
            'duree_formation' => '3 ans',
            'tarif' => 'environ 45,000 à 95,000 MAD/AN',
            'internat' => true,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut de Génie Appliqué',
            'abr' => 'IGA',
            'nom_ar'=>'معهد الهندسة التطبيقية ',  
            'duree_formation' => '5 ans',
            'tarif' => ' environ 40,000 à 85,000 MAD/AN',
            'internat' => false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Marocaine des Sciences de l Ingénieur',
            'abr' => 'EMSI',
            'nom_ar'=>' المدرسة المغربية لعلوم المهندس',  
            'duree_formation' => '5 ans',
            'tarif' => '',
            'internat' => false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Institut Supérieur de Génie Appliqué',
            'abr' => 'ISGA',
            'nom_ar'=>'المعهد العالي للهندسة التطبيقية ',  
            'duree_formation' => '5 ans',
            'tarif' => ' Environ 40,000 à 80,000 MAD/AN',
            'internat' => false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Marocaine de Gestion',
            'abr' => 'EMG',
            'nom_ar'=>'المدرسة المغربية للتسيير',  
            'duree_formation' => '5 ans',
            'tarif' => ' Environ 30,000 à 70,000 MAD/AN',
            'internat' => false,
            'status' => 'privé'
        ]);

        Universite::factory()->create([
            'nom' => 'Institut Supérieur des Télécommunications et du Logistique ',
            'abr' => 'ISTL',
            'nom_ar'=>'المعهد العالي للاتصالات واللوجستيك ',  
            'duree_formation' => '3 ans',
            'tarif' => 'Environ 45,000 à 85,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Hautes Études de Management',
            'abr' => 'HEM',
            'nom_ar'=>'المدرسة العليا للتدبير ',  
            'duree_formation' => '5 ans',
            'tarif' => ' environ 50,000 à 120,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Haute École des Études Commerciales',
            'abr' => 'HEEC',
            'nom_ar'=>' المدرسة العليا للدراسات التجارية',  
            'duree_formation' => '5 ans',
            'tarif' => 'environ 40,000 - 90,000 MAD/AN',
            'internat' =>true ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'SUP MANAGEMENT',
            'abr' => 'SUP MANAGEMENT',
            'nom_ar'=>' سوب ماناجمان ',  
            'duree_formation' => '3 ans',
            'tarif' => 'environ 35,000 à 75,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'International Institute for Higher Education in Morocco)',
            'abr' => 'IIHEM',
            'nom_ar'=>'المعهد الدولي للتعليم العالي بالمغرب ',  
            'duree_formation' => '3 ans',
            'tarif' => 'environ 60,000 à 130,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École d Ingénieurs Généralistes',
            'abr' => 'EIGSI',
            'nom_ar'=>'مدرسة المهندسين العامين',  
            'duree_formation' => '5 ans',
            'tarif' => 'environ 70,000 à 140,000 MAD/AN',
            'internat' =>true ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure des Professions Infirmières et Techniques Médicales',
            'abr' => 'SUPMTI',
            'nom_ar'=>'المدرسة العليا للمهن التمريضية والتقنيات الطبية ',  
            'duree_formation' => '3 ans',
            'tarif' => ' environ 35,000 à 65,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École des Hautes Études en Ingénierie',
            'abr' => 'EHEI',
            'nom_ar'=>'مدرسة الدراسات العليا في الهندسة ',  
            'duree_formation' => '5 ans',
            'tarif' => '50,000 - 100,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        
        Universite::factory()->create([
            'nom' => 'École Marocaine des Arts Appliqués',
            'abr' => 'EMAA',
            'nom_ar'=>'المدرسة المغربية للفنون التطبيقية ',  
            'duree_formation' => '5 ans',
            'tarif' => 'Environ 40,000 à 80,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Hautes Études en Sciences et Techniques de l Ingénierie et Management',
            'abr' => 'HESTIM',
            'nom_ar'=>' الدراسات العليا في علوم وتقنيات الهندسة والتدبير ',  
            'duree_formation' => '3 ans',
            'tarif' => '45,000  à 95,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Hautes Études Commerciales et Informatiques',
            'abr' => 'HECI',
            'nom_ar'=>'الدراسات العليا التجارية والإعلامية ',  
            'duree_formation' => '5 ans',
            'tarif' => '35,000  à 70,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure des Ressources Humaines',
            'abr' => 'SUP RH ',
            'nom_ar'=>' المدرسة العليا لموارد البشرية',  
            'duree_formation' => '3 ans',
            'tarif' => '40,000 - 85,000 MAD/AN',
            'internat' =>false ,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Supérieure en Sciences de la Santé',
            'abr' => 'ESSS',
            'nom_ar'=>'المدرسة العليا لعلوم الصحة ',  
            'duree_formation' => '3 ans',
            'tarif' => '50,000 - 100,000 MAD/AN',
            'internat' =>false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'École Nationale Supérieure d Informatique',
            'abr' => 'ENSI',
            'nom_ar'=>'المدرسة الوطنية العليا للمعلوميات ',  
            'duree_formation' => '3 ans',
            'tarif' => '5,000 - 15,000 MAD/AN',
            'internat' =>false,
            'status' => 'privé'
        ]);
        Universite::factory()->create([
            'nom' => 'Hautes Études Commerciales et Financières',
            'abr' =>  'HECF',
            'nom_ar'=>'الدراسات العليا التجارية والمالية ',  
            'duree_formation' => '3 ans',
            'tarif' => '45,000 - 95,000 MAD/AN',
            'internat' =>false,
            'status' => 'privé'
        ]);
      
        User::create([
            'first_name' => 'admin',
            'last_name' => 'alaoui',
            'email' => 'admin@gmail.com',
            'password' => 'admin',
            'tel' => '0654789631',
            'role' => 'admin',
        ]);
    }
}
