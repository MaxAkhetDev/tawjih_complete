<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ArticleController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(Article::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            "titre" => "bail|required",
            "image_principale" => "nullable|mimes:png,jpg,svg,jepg",
            "documents" => "nullable",
            "contenu" => "nullable",
            "date_publication" => "nullable",
            "user_id" => "bail|required",
        ]);
        $article = new Article();

        $article->titre = $request->titre;
        $article->user_id = $request->user_id;
        $article->contenu = $request->contenu;
        $article->date_publication = $request->date_publication;
        

        if ($request->hasFile('image_principale')) {
            $folder = 'articles/'.$request->date_publication.'/image_principale';//.date('Y-d-m_H:i')
            $file_name = Str::random(32).'.'.$request->image_principale->extension();

            $headFile = $request->file('image_principale'); // This gets the UploadedFile instance
            $headFile->storeAs($folder, $file_name,'public');
            $article->image_principale = $file_name;
            // $article->save();


        }
        if($request->documents){
            $i=0;
            $t=array();
            foreach ($request->file('documents') as $doc) {
                // if ($doc->hasFile()) {
                $i++;
                $folder = 'articles/'.$request->date_publication.'/documents';//.date('Y-d-m_H:i')
                $file_name = Str::random(32).'.'.$doc->extension();
                // $file_name = 'doc.'.$doc->extension();

                // $file = $request->file('image_principale'); // This gets the UploadedFile instance
                $doc->storeAs($folder, $file_name,'public');
                array_push($t,$file_name);

                // }
                $article->documents = json_encode($t);
                // $x=json_encode($t);
            }
            


            
        }

       


            $article->save();
            return response()->json($article);
        
        // return response()->json(
        //     [ 
        //         'status' => true,
        //         'message' => 'article ajouté avec succès !',
        //         // 'v' => $x
        //     ],200
        // );
    }

    /**
     * Display the specified resource.
     */
    public function show(Article $article)
    {
        $titre=  $article->titre;
        $image_principale=  $article->image_principale;
        $contenu=  $article->contenu;
        $date_publication=  $article->date_publication;
        $documents = json_decode($article->documents);
        $created_at = $article->created_at;
        $updated_at = $article->updated_at;


        return response()->json(
            [ 
                'status' => true,
                // 'message' => "article modifié avec succès !",
                'titre' => $titre,
                'image_principale' => $image_principale,
                'contenu' => $contenu,
                'date_publication' => $date_publication,
                'documents' => $documents,
                'created_at' => $created_at,
                'updated_at' => $updated_at,
            ],200
        );
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Article $article )//Article $article
    {
        $request->validate([
            'titre' => 'required',
            'image_principale' => 'nullable|mimes:png,jpg,svg,jepg',
            'documents' => 'nullable',
            'contenu' => 'nullable',
            'date_publication' => 'nullable',
            'user_id' => 'required',
        ]);
        $article->titre = $request->titre;
        $article->user_id = $request->user_id;
        $article->contenu = $request->contenu;

        if ($request->hasFile('image_principale')) {
            $folder = 'articles/'.$request->date_publication.'/image_principale';//.date("Y-d-m_H:i")
            $file_name = Str::random(32).".".$request->image_principale->extension();

            $headFile = $request->file('image_principale'); // This gets the UploadedFile instance
            $headFile->storeAs($folder, $file_name,'public');
            $article->image_principale = $file_name;
            // $article->save();


        }
        if($request->documents && !$request->prevDocsKeep){
            $i=0;
            $t=array();
            foreach ($request->file("documents") as $doc) {
                $i++;
                $folder = "articles/".$request->date_publication."/documents";//.date("Y-d-m_H:i")
                $file_name = Str::random(32).".".$doc->extension();
                $doc->storeAs($folder, $file_name,'public');
                array_push($t,$file_name);

                $article->documents = json_encode($t);
                
            }
        }
        if($request->prevDocsKeep && !$request->documents){
            $t=array();
            foreach ($request->prevDocsKeep as $prevDoc) {
                array_push($t,$prevDoc);
            }
            $article->documents = json_encode($t);
        }
        if($request->documents && $request->prevDocsKeep){
            $i=0;
            $t=array();
            foreach ($request->file('documents') as $doc) {
                $i++;
                $folder = 'articles/'.$request->date_publication.'/documents';//.date("Y-d-m_H:i")
                $file_name = Str::random(32).'.'.$doc->extension();
                $doc->storeAs($folder, $file_name,'public');
                array_push($t,$file_name);

                // $article->documents = json_encode($t);
                
            }
            foreach ($request->prevDocsKeep as $prevDoc) {
                array_push($t,$prevDoc);
            }
            $article->documents = json_encode($t);

        }
        
    
        $article->save();

        
        // return response()->json(
        //     [ 
        //         'status' => true,
        //         'message' => "article modifié avec succès !",
        //         'articleDocs' => $article->documents
        //     ],200
        // );

        return response()->json($article);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Article $article)
    {
        // $x = explode(".",$article->image_principale);
        // $extention= $x[1];
        // $file="articles/".$article->titre."/image_principale.".$extention;
        // $file="articles/inscription/image_principale.png";
        // // $msg=$file;

        // // if (Storage::disk('public')->exists($file)) {
        //     $msg=$file." ***";
        //     Storage::disk('public')->delete($file);
        // // }

        $article->delete();
        // Storage::disk('public')->delete($file);
        return response()->json(['message' => 'Article supprimé']);

    }
}
