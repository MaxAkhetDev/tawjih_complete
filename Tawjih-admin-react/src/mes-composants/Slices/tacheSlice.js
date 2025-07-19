import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../axios";


const initState = {
    dbTaches: [],
    loading: false,
    error:null
};

const getTaches = createAsyncThunk("tache/getTaches", async () => {
    return await Axios.get(`${process.env.REACT_APP_BASE_URL}/api/taches`).then(res => res.data);
})

const addTache = createAsyncThunk("tache/addTache", async (data) => {
    return await Axios.post(`${process.env.REACT_APP_BASE_URL}/api/taches`,data).then(res => res.data);
})

const updateTache = createAsyncThunk("tache/updateTache", async (data) => {
    return await Axios.put(`${process.env.REACT_APP_BASE_URL}/api/taches/${data.id}`,data.content).then(res => res.data);
})

const deleteTache = createAsyncThunk("tache/deleteTache", async (data) => {
    return await Axios.delete(`${process.env.REACT_APP_BASE_URL}/api/taches/${data}`).then(res => res.data);
})

const tacheSlice = createSlice({
    name: "tache",
    initialState: initState,
    reducers: {
        viderListe: (st) => { st.dbTaches= [] }
    },
    extraReducers: (builder) => {
        builder.addCase(
            getTaches.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            getTaches.fulfilled, (st, act) => {
            st.loading = false;
            st.dbTaches = act.payload;
            st.error = null;
        }).addCase(
            getTaches.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        }).addCase(
            addTache.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            addTache.fulfilled, (st, act) => {
            st.loading = false;
            st.dbTaches.push(act.payload)
            st.error = null;
        }).addCase(
            addTache.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        }).addCase(
            updateTache.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            updateTache.fulfilled, (st,act) => {
                st.loading = false;
                let id = st.dbTaches.findIndex(x=>x.id===act.payload.id)//findIndex
                st.dbTaches[id] = act.payload//splice
                st.error = null;
        }).addCase(
            updateTache.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        }).addCase(
            deleteTache.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            deleteTache.fulfilled, (st, act) => {
            st.loading = false;
            st.dbTaches = st.dbTaches.filter(x=>x.id!==act.payload.id)//filter
            // id = st.dbTaches.findIndex(x=>x.id===act.payload.id)//findIndex
            // st.dbTaches = st.dbTaches.splice(id,1)//splice
            st.error = null;
        }).addCase(
            deleteTache.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        })
    }
});

export const {viderListe}=tacheSlice.actions;
export {getTaches,addTache,updateTache,deleteTache};
export default tacheSlice.reducer;