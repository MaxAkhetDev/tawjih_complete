import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "axios";


const initState = {
    dbArticles: [],
    loading: false,
    error:null
};

const getArticles = createAsyncThunk("article/getArticles", async () => {
    return await Axios.get("http://192.168.1.2:8000/api/articles").then(res => res.data);
})

const addArticle = createAsyncThunk("article/addArticle", async (data) => {
    return await Axios.post("http://192.168.1.2:8000/api/articles",data).then(res => res.data);
})

const updateArticle = createAsyncThunk("article/updateArticle", async (data) => {
    return await Axios.put(`http://192.168.1.2:8000/api/articles${data.id}`,data.content).then(res => res.data);
})

const deleteArticle = createAsyncThunk("article/deleteArticle", async (data) => {
    return await Axios.delete(`http://192.168.1.2:8000/api/articles${data}`).then(res => res.data);
})

const articleSlice = createSlice({
    name: "article",
    initialState: initState,
    reducers: {
        viderListe: (st) => { st.dbArticles = [] }
    },
    extraReducers: (builder) => {
        builder.addCase(
            getArticles.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            getArticles.fulfilled, (st, act) => {
            st.loading = false;
            st.dbArticles = act.payload;
            st.error = null;
        }).addCase(
            getArticles.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        }).addCase(
            addArticle.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            addArticle.fulfilled, (st, act) => {
            st.loading = false;
            st.dbArticles.push(act.payload)
            st.error = null;
        }).addCase(
            addArticle.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        }).addCase(
            updateArticle.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            updateArticle.fulfilled, (st) => {
                st.loading = false;
                id = st.dbArticles.findIndex(x=>x.id===act.payload.id)//findIndex
                st.dbArticles = st.dbArticles.splice(id,1,act.payload.newArticle)//splice
                st.error = null;
        }).addCase(
            updateArticle.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        }).addCase(
            deleteArticle.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            deleteArticle.fulfilled, (st) => {
                st.loading = false;
                st.dbArticles = st.dbArticles.filter(x=>x.id!==act.payload.id)//filter
                id = st.dbArticles.findIndex(x=>x.id===act.payload.id)//findIndex
                st.dbArticles = st.dbArticles.splice(id,1)//splice
                st.error = null;
        }).addCase(
            deleteArticle.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        })
    }
});


export const {viderListe}=articleSlice.actions;
export {getArticles,addArticle,deleteArticle,updateArticle};
export default articleSlice.reducer;
