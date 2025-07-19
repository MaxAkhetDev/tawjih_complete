import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../axios";


const initState = {
    dbEtudiants: [],
    idEtud:"",
    etudiantInfo: {},
    parents: [],
    tuteur: [],
    baccalaureat: [],
    loisirs: [],
    langues: [],
    abonnements: [],
    loading: false,
    error:null
};

const getEtudiants = createAsyncThunk("etudiant/getEtudiants", async () => {
    return await Axios.get(`${process.env.REACT_APP_BASE_URL}/api/etudiants`).then(res => res.data);
})

const getEtudiant = createAsyncThunk("etudiant/getEtudiant", async (data) => {
    return await Axios.get(`${process.env.REACT_APP_BASE_URL}/api/etudiants/${data}`).then(res => res.data);
})

const getEtudiantByUser = createAsyncThunk("etudiant/getEtudiantUser", async (data) => {
    return await Axios.get(`${process.env.REACT_APP_BASE_URL}/api/user/etudiants/${data}`).then(res => res.data);
})

const addEtudiant = createAsyncThunk("etudiant/addEtudiant", async (data) => {
    return await Axios.post(`${process.env.REACT_APP_BASE_URL}/api/etudiants`, data, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Accept': 'application/json',
        }
    }).then(res => res.data);
})

const updateEtudiant = createAsyncThunk("etudiant/updateEtudiant", async (data) => {
    return await Axios.put(`${process.env.REACT_APP_BASE_URL}/api/etudiants${data.id}`,data.content).then(res => res.data);
})

const deleteEtudiant = createAsyncThunk("etudiant/deleteEtudiant", async (data) => {
    return await Axios.delete(`${process.env.REACT_APP_BASE_URL}/api/etudiants${data}`).then(res => res.data);
})

const etudiantSlice = createSlice({
    name: "etudiant",
    initialState: initState,
    reducers: {
        viderListe: (st) => { st.dbEtudiants = [] }
    },
    extraReducers: (builder) => {
        builder.addCase(
            getEtudiants.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            getEtudiants.fulfilled, (st, act) => {
                st.loading = false;
                st.dbEtudiants = act.payload;
                st.error = null;
        }).addCase(
            getEtudiants.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        }).addCase(
            getEtudiant.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            getEtudiant.fulfilled, (st, act) => {
                console.log(act.payload);
                
                st.etudiantInfo = act.payload.etudiant;
                st.parents = act.payload.parents;
                st.tuteur = act.payload.tuteur;
                st.baccalaureat = act.payload.baccalaureat;
                st.loading = false;
                st.error = null;
        }).addCase(
            getEtudiant.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        }).addCase(
            addEtudiant.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            addEtudiant.fulfilled, (st, act) => {
                st.loading = false;
                st.idEtud=act.payload.id
                st.etudiantInfo = act.payload.etudiant;
                st.error = null;
        }).addCase(
            addEtudiant.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        })
        // Handle the getEtudiantByUser action
        .addCase(
            getEtudiantByUser.pending, (st) => { 
                st.loading = true;
                st.error = null;
        }).addCase(
            getEtudiantByUser.fulfilled, (st, act) => {
                st.loading = false;
                const {etudiant, parents, tuteur, baccalaureat, loisirs, langues, abonnements} = act.payload;
                st.etudiantInfo = etudiant;
                st.parents = parents;
                st.tuteur = tuteur;
                st.baccalaureat = baccalaureat;
                // st.loisirs = loisirs;
                st.langues = langues;
                st.abonnements = abonnements;
                st.error = null;
                console.log("Etudiant by user:", act.payload);
                
        }).addCase(
            getEtudiantByUser.rejected, (st, act) => {          
                st.loading = false;
                st.error = act.error.message;
        })
        .addCase(
            updateEtudiant.pending, (st) => {
                st.loading = true;
                st.error = null;
        })
        .addCase(
            updateEtudiant.fulfilled, (st) => {
                    st.loading = false;
                    id = st.dbEtudiants.findIndex(x=>x.id===act.payload.id)//findIndex
                    st.dbEtudiants = st.dbEtudiants.splice(id,1,act.payload.newEtudiant)//splice
                    st.error = null;
        }).addCase(
            updateEtudiant.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        }).addCase(
            deleteEtudiant.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            deleteEtudiant.fulfilled, (st) => {
                    st.loading = false;
                    st.dbEtudiants = st.dbEtudiants.filter(x=>x.id!==act.payload.id)//filter
                    id = st.dbEtudiants.findIndex(x=>x.id===act.payload.id)//findIndex
                    st.dbEtudiants = st.dbEtudiants.splice(id,1)//splice
                    st.error = null;
        }).addCase(
            deleteEtudiant.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        })
    }
});


export const {viderListe}=etudiantSlice.actions;
export {getEtudiants,getEtudiant,addEtudiant,deleteEtudiant,updateEtudiant, getEtudiantByUser};
export default etudiantSlice.reducer;
