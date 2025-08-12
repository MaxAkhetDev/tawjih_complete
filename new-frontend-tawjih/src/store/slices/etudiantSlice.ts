
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../../services/axios";


// Types principaux
export interface Etudiant {
    id: string;
    [key: string]: any;
}

export interface Parent {
    id: string;
    [key: string]: any;
}

export interface Tuteur {
    id: string;
    [key: string]: any;
}

export interface Baccalaureat {
    id: string;
    [key: string]: any;
}

export interface Loisir {
    id: string;
    [key: string]: any;
}

export interface Langue {
    id: string;
    [key: string]: any;
}

export interface Abonnement {
    id: string;
    [key: string]: any;
}

export interface EtudiantState {
    dbEtudiants: Etudiant[];
    idEtud: string;
    etudiantInfo: Partial<Etudiant>;
    parents: Parent[];
    tuteur: Tuteur[];
    baccalaureat: Baccalaureat[];
    loisirs: Loisir[];
    langues: Langue[];
    abonnements: Abonnement[];
    loading: boolean;
    error: string | null;
}

const initState: EtudiantState = {
    dbEtudiants: [],
    idEtud: "",
    etudiantInfo: {},
    parents: [],
    tuteur: [],
    baccalaureat: [],
    loisirs: [],
    langues: [],
    abonnements: [],
    loading: false,
    error: null
};


// Async thunks typés
export const getEtudiants = createAsyncThunk<Etudiant[]>(
    "etudiant/getEtudiants",
    async () => {
        const res = await Axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/v1/etudiants`);
        return res.data as Etudiant[];
    }
);

export const getEtudiant = createAsyncThunk<any, string>(
    "etudiant/getEtudiant",
    async (data) => {
        return await Axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/v1/etudiants/${data}`).then(res => res.data);
    }
);

export const getEtudiantByUser = createAsyncThunk<any, string>(
    "etudiant/getEtudiantUser",
    async (data) => {
        const res = await Axios.get(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/v1/user/etudiants/${data}/`);
        console.log('payload getEtudiantByUser', res.data);
        return res.data;
    }
);

export const addEtudiant = createAsyncThunk<any, any>(
    "etudiant/addEtudiant",
    async (data) => {
        return await Axios.post(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/v1/etudiants`, data, {
            headers: {
                'Content-Type': 'multipart/form-data',
                'Accept': 'application/json',
            }
        }).then(res => res.data);
    }
);

export const updateEtudiant = createAsyncThunk<any, { id: string, content: any }>(
    "etudiant/updateEtudiant",
    async (data) => {
        return await Axios.put(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/v1/etudiants${data.id}/`, data.content).then(res => res.data);
    }
);

export const deleteEtudiant = createAsyncThunk<any, string>(
    "etudiant/deleteEtudiant",
    async (data) => {
        return await Axios.delete(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'}/api/v1/etudiants${data}`).then(res => res.data);
    }
);


const etudiantSlice = createSlice({
    name: "etudiant",
    initialState: initState,
    reducers: {
        viderListe: (st: EtudiantState) => { st.dbEtudiants = []; }
    },
    extraReducers: (builder) => {
        builder.addCase(
            getEtudiants.pending, (st: EtudiantState) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            getEtudiants.fulfilled, (st: EtudiantState, act) => {
                st.loading = false;
                st.dbEtudiants = act.payload;
                st.error = null;
        }).addCase(
            getEtudiants.rejected, (st: EtudiantState, act) => {
                st.loading = false;
                st.error = act.error.message || null;
        }).addCase(
            getEtudiant.pending, (st: EtudiantState) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            getEtudiant.fulfilled, (st: EtudiantState, act) => {
                st.etudiantInfo = act.payload.etudiant;
                st.parents = act.payload.parents;
                st.tuteur = act.payload.tuteur;
                st.baccalaureat = act.payload.baccalaureat;
                st.loading = false;
                st.error = null;
        }).addCase(
            getEtudiant.rejected, (st: EtudiantState, act) => {
                st.loading = false;
                st.error = act.error.message || null;
        }).addCase(
            addEtudiant.pending, (st: EtudiantState) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            addEtudiant.fulfilled, (st: EtudiantState, act) => {
                st.loading = false;
                st.idEtud = act.payload.id;
                st.etudiantInfo = act.payload.etudiant;
                st.error = null;
        }).addCase(
            addEtudiant.rejected, (st: EtudiantState, act) => {
                st.loading = false;
                st.error = act.error.message || null;
        })
        // Handle the getEtudiantByUser action
        .addCase(
            getEtudiantByUser.pending, (st: EtudiantState) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            getEtudiantByUser.fulfilled, (st: EtudiantState, act) => {
                st.loading = false;
                const { etudiant, parents, tuteur, baccalaureat, loisirs, langues, abonnements } = act.payload;
                st.etudiantInfo = etudiant;
                st.parents = parents;
                st.tuteur = tuteur;
                st.baccalaureat = baccalaureat;
                st.loisirs = loisirs;
                st.langues = langues;
                st.abonnements = abonnements;
                st.error = null;
        }).addCase(
            getEtudiantByUser.rejected, (st: EtudiantState, act) => {
                st.loading = false;
                st.error = act.error.message || null;
                
        })
        .addCase(
            updateEtudiant.pending, (st: EtudiantState) => {
                st.loading = true;
                st.error = null;
        })
        .addCase(
            updateEtudiant.fulfilled, (st: EtudiantState, act) => {
                st.loading = false;
                const id = st.dbEtudiants.findIndex(x => x.id === act.payload.id);
                st.dbEtudiants.splice(id, 1, act.payload.newEtudiant);
                st.error = null;
        }).addCase(
            updateEtudiant.rejected, (st: EtudiantState, act) => {
                st.loading = false;
                st.error = act.error.message || null;
        }).addCase(
            deleteEtudiant.pending, (st: EtudiantState) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            deleteEtudiant.fulfilled, (st: EtudiantState, act) => {
                st.loading = false;
                st.dbEtudiants = st.dbEtudiants.filter(x => x.id !== act.payload.id);
                st.error = null;
        }).addCase(
            deleteEtudiant.rejected, (st: EtudiantState, act) => {
                st.loading = false;
                st.error = act.error.message || null;
        });
    }
});

export const { viderListe } = etudiantSlice.actions;
export default etudiantSlice.reducer;