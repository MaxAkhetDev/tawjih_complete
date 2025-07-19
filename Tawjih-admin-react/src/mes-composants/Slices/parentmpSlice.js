import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../axios";


const initState = {
    dbParentmps: [],
    pere: {},
    mere: {},
    loading: false,
    error: null
};

const getParentmps = createAsyncThunk("parentmp/getParentmps", async (data) => {
    return await Axios.get("http://localhost:8000/api/parentmps", data).then(res => res.data);
})

const addParentmp = createAsyncThunk("parentmp/addParentmp", async (data) => {
    return await Axios.post("http://localhost:8000/api/parentmps", data).then(res => res.data);
})

const addPeremere = createAsyncThunk("parentmp/addPeremere", async (data) => {
    return await Axios.post("http://localhost:8000/api/peremere", data).then(res => res.data);
})

const updateParentmp = createAsyncThunk("parentmp/updateParentmp", async (data) => {
    return await Axios.put(`http://localhost:8000/api/parentmps/${data.id}`, data.content).then(res => res.data);
})

const deleteParentmp = createAsyncThunk("parentmp/deleteParentmp", async (data) => {
    return await Axios.delete(`http://localhost:8000/api/parentmps/${data}`).then(res => res.data);
})

const getParents = createAsyncThunk("parentmp/getParents", async (data) => {
    return await Axios.get(`http://localhost:8000/api/peremere/${data}`).then(res => res.data);
})

const parentmpSlice = createSlice({
    name: "parentmp",
    initialState: initState,
    reducers: {
        viderListe: (st) => { st.dbParentmps = [] }
    },
    extraReducers: (builder) => {
        builder.addCase(
            getParentmps.pending, (st) => {
                st.loading = true;
                st.error = null;
            }).addCase(
                getParentmps.fulfilled, (st, act) => {
                    st.loading = false;
                    st.dbParentmps = act.payload;
                    st.error = null;
                }).addCase(
                    getParentmps.rejected, (st, act) => {
                        st.loading = false;
                        st.error = act.error.message;
                    }).addCase(
                        addParentmp.pending, (st) => {
                            st.loading = true;
                            st.error = null;
                        }).addCase(
                            addParentmp.fulfilled, (st, act) => {
                                st.loading = false;
                                st.dbParentmps.push(act.payload)
                                st.error = null;
                            }).addCase(
                                addParentmp.rejected, (st, act) => {
                                    st.loading = false;
                                    st.error = act.error.message;
                                }).addCase(
                                    addPeremere.pending, (st) => {
                                        st.loading = true;
                                        st.error = null;
                                    }).addCase(
                                        addPeremere.fulfilled, (st, act) => {
                                            st.loading = false;
                                            st.pere = act.payload.pere
                                            st.mere = act.payload.mere
                                            st.error = null;
                                        })
                                        // get parents
                                        .addCase(
                                            getParents.rejected, (st, act) => {
                                            st.loading = false;
                                            st.error = act.error.message;
                                        }).addCase(
                                            getParents.pending, (st) => {
                                            st.loading = true;
                                            st.error = null;
                                        }).addCase(
                                            getParents.fulfilled, (st, act) => {
                                            st.loading = false;
                                            st.pere = act.payload.pere
                                            st.mere = act.payload.mere
                                            st.error = null;
                                        })
                                        .addCase(
                                            addPeremere.rejected, (st, act) => {
                                                st.loading = false;
                                                st.error = act.error.message;
                                            }).addCase(
                                                updateParentmp.pending, (st) => {
                                                    st.loading = true;
                                                    st.error = null;
                                                }).addCase(
                                                    updateParentmp.fulfilled, (st) => {
                                                        st.loading = false;
                                                        id = st.dbParentmps.findIndex(x => x.id === act.payload.id)//findIndex
                                                        st.dbParentmps = st.dbParentmps.splice(id, 1, act.payload.newParentmp)//splice
                                                        st.error = null;
                                                    }).addCase(
                                                        updateParentmp.rejected, (st, act) => {
                                                            st.loading = false;
                                                            st.error = act.error.message;
                                                        }).addCase(
                                                            deleteParentmp.pending, (st) => {
                                                                st.loading = true;
                                                                st.error = null;
                                                            }).addCase(
                                                                deleteParentmp.fulfilled, (st) => {
                                                                    st.loading = false;
                                                                    st.dbParentmps = st.dbParentmps.filter(x => x.id !== act.payload.id)//filter
                                                                    id = st.dbParentmps.findIndex(x => x.id === act.payload.id)//findIndex
                                                                    st.dbParentmps = st.dbParentmps.splice(id, 1)//splice
                                                                    st.error = null;
                                                                }).addCase(
                                                                    deleteParentmp.rejected, (st, act) => {
                                                                        st.loading = false;
                                                                        st.error = act.error.message;
                                                                    })
    }
});


export const { viderListe } = parentmpSlice.actions;
export { getParentmps, addPeremere, addParentmp, deleteParentmp, updateParentmp, getParents };
export default parentmpSlice.reducer;
