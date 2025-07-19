import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../axios";


const initState = {
    supinfo:{},
    loading: false,
    error:null
};

const addSupinfo = createAsyncThunk("supinfo/addSupinfo", async (data) => {
    return await Axios.post(`${process.env.REACT_APP_BASE_URL}/api/supinfo`, data).then(res => res.data);
});

//get supinfo by id
const getSupinfoById = createAsyncThunk("supinfo/getSupinfoById", async (id) => {
    return await Axios.get(`${process.env.REACT_APP_BASE_URL}/api/supinfo/${id}`).then(res => res.data);
});

const supinfoSlice = createSlice({
    name: "supinfo",
    initialState: initState,
    extraReducers: (builder) => {
        builder.addCase(
            addSupinfo.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            addSupinfo.fulfilled, (st, act) => {
                st.loading = false;
                st.supinfo = act.payload.supinfo;
                st.error = null;
        }).addCase(
            addSupinfo.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        })
        .addCase(
            getSupinfoById.pending, (st) => {
                st.loading = true;
                st.error = null;
        }).addCase(
            getSupinfoById.fulfilled, (st, act) => {
                st.loading = false;
                st.supinfo = act.payload.supinfo;
                st.error = null;
        }).addCase(
            getSupinfoById.rejected, (st, act) => {
                st.loading = false;
                st.error = act.error.message;
        });
    }
});



export {addSupinfo, getSupinfoById};
export default supinfoSlice.reducer;
