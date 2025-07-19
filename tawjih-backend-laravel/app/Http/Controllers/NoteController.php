<?php

namespace App\Http\Controllers;

use App\Models\Note;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Note::all();
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $nt = $request->validate([
            'moy_regional'=>'required',
            'note_ar_regional'=>'required',
            'note_fr_regional'=>'required',
            'moy_general_cc_1bac'=>'required',
            'moy_cc_s1_2bac'=>'required',
            'note_cc_math'=>'required',
            'note_cc_pc'=>'required',
            'note_cc_fr'=>'required',
            'note_cc_ang'=>'required',
            'note_cc_sp'=>'required',
            'baccalaureat_id' => 'required'
        ]);

        Note::create($nt);
        return $nt;
    }

    /**
     * Display the specified resource.
     */
    public function show(Note $note)
    {
        return $note;
    }

    /**
   
     * Update the specified resource in storage.
     */
    public function update(Request $request, Note $note)
    {
        $nt = $request->validate([
            'moy_regional'=>'required',
            'note_ar_regional'=>'required',
            'note_fr_regional'=>'required',
            'moy_general_cc_1bac'=>'required',
            'moy_cc_s1_2bac'=>'required',
            'note_cc_math'=>'required',
            'note_cc_pc'=>'required',
            'note_cc_fr'=>'required',
            'note_cc_ang'=>'required',
            'note_cc_sp'=>'required',
            'baccalaureat_id' => 'required'
        ]);

        $note->update($nt);
        return $nt;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Note $note)
    {
        $note->delete();
        return ['message' => "note supprimé"];
    }
}
