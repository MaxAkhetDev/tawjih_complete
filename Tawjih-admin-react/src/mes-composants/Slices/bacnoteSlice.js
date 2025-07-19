import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../axios";


const initState = {
    bacnote:{},
    loading: false,
    error:null
};

const addBacnotes = createAsyncThunk("addBacnotes/bacnotes", async (data) => {
    return await Axios.post(`${process.env.REACT_APP_BASE_URL}/api/bacnotes`, data, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Accept': 'application/json',
        }
    }).then(res => res.data);
});

const getBacnotes = createAsyncThunk("bacnote/getBacnotes", async (data) => {
    return await Axios.get(`${process.env.REACT_APP_BASE_URL}/api/bacnotes/${data}`).then(res => res.data);
})

const bacnoteSlice = createSlice({
    name: "bacnotes",
    initialState: initState,
    reducers: {
        viderListe: (st) => { st.dbEtudiants = [] }
    },
    extraReducers: (builder) => {
        builder.addCase(
            addBacnotes.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            addBacnotes.fulfilled, (st, act) => {
                st.loading = false;
                st.bacnote=act.payload.bacnote
                st.error = null;
        }).addCase(
            addBacnotes.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        })
        // getBacnotes by etudiant id
        .addCase(
            getBacnotes.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            getBacnotes.fulfilled, (st, act) => {
                st.loading = false;
                st.bacnote=act.payload.bacnote
                st.error = null;
        }).addCase(
            getBacnotes.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        })

    }
});


export const {viderListe}=bacnoteSlice.actions;
export {addBacnotes, getBacnotes};
export default bacnoteSlice.reducer;
