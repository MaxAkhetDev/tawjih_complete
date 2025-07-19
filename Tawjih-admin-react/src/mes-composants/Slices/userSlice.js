import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import Axios from "../axios";


const initState = {
    dbUsers: [],
    loading: false,
    error:null
};

const getUsers = createAsyncThunk("user/getUsers", async () => {
    return await Axios.get(`${process.env.REACT_APP_BASE_URL}/api/users`).then(res => res.data);
})

// const addUser = createAsyncThunk("user/addUser", async (data) => {
//     return await Axios.post("http://localhost:8000/api/users",data).then(res => res.data);
// })

const updateUser = createAsyncThunk("user/updateUser", async (data) => {
    return await Axios.put(`${process.env.REACT_APP_BASE_URL}/api/users/${data.id}`,data.content).then(res => res.data);
})

const deleteUser = createAsyncThunk("user/deleteUser", async (data) => {
    return await Axios.delete(`${process.env.REACT_APP_BASE_URL}/api/users/${data}`).then(res => res.data);
})

const userSlice = createSlice({
    name: "user",
    initialState: initState,
    reducers: {
        viderListe: (st) => { st.dbUsers = [] }
    },
    extraReducers: (builder) => {
        builder.addCase(
            getUsers.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            getUsers.fulfilled, (st, act) => {
            st.loading = false;
            st.dbUsers = act.payload;
            st.error = null;
        }).addCase(
            getUsers.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        // }).addCase(
        //     addUser.pending, (st) => {
        //     st.loading = true;
        //     st.error = null;
        // }).addCase(
        //     addUser.fulfilled, (st, act) => {
        //     st.loading = false;
        //     st.dbUsers.push(act.payload)
        //     st.error = null;
        // }).addCase(
        //     addUser.rejected, (st, act) => {
        //     st.loading = false;
        //     st.error = act.error.message;
        }).addCase(
            updateUser.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            updateUser.fulfilled, (st,act) => {
            console.log(act.payload);
            
            st.loading = false;
            let pos = st.dbUsers.findIndex(x=>x.id===act.payload.id)//findIndex
            // st.dbUsers = st.dbUsers.splice(pos,1,act.payload)//splice
            st.dbUsers[pos] = act.payload//splice
            st.error = null;
        }).addCase(
            updateUser.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        }).addCase(
            deleteUser.pending, (st) => {
            st.loading = true;
            st.error = null;
        }).addCase(
            deleteUser.fulfilled, (st,act) => {
                st.loading = false;
                st.dbUsers = st.dbUsers.filter(x=>x.id!==act.payload.id)//filter
                // let id = st.dbUsers.findIndex(x=>x.id===act.payload.id)//findIndex
                // st.dbUsers = st.dbUsers.splice(id,1)//splice
                // st.dbUsers[id] = act.payload//splice
                st.error = null;
        }).addCase(
            deleteUser.rejected, (st, act) => {
            st.loading = false;
            st.error = act.error.message;
        })
    }
});


export const {viderListe}=userSlice.actions;
export {getUsers,deleteUser,updateUser};
export default userSlice.reducer;
