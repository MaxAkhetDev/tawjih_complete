
import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import api from "../../services/axios";

export interface LoisirOption {
  value: string;
  label: string;
  id?: string;
  [key: string]: any;
}

export interface LoisirState {
  dbLoisirs: LoisirOption[];
  loading: boolean;
  error: string | null;
}

const initialState: LoisirState = {
  dbLoisirs: [],
  loading: false,
  error: null,
};

export const getLoisirs = createAsyncThunk<LoisirOption[]>(
  "loisir/getLoisirs",
  async () => {
    const res = await api.get<any[]>("/api/loisirs");
    // Map pour correspondre à l'ancien format { value, label }
    return res.data.map((el: any) => ({ value: el.id, label: el.nom_fr, ...el }));
  }
);

export const addLoisir = createAsyncThunk<any, any>(
  "loisir/addLoisir",
  async (data) => {
    const res = await api.post("/api/loisirs", data);
    return res.data;
  }
);

export const updateLoisir = createAsyncThunk<any, { id: string, content: any }>(
  "loisir/updateLoisir",
  async (data) => {
    const res = await api.put(`/api/loisirs${data.id}`, data.content);
    return res.data;
  }
);

export const deleteLoisir = createAsyncThunk<any, string>(
  "loisir/deleteLoisir",
  async (id) => {
    const res = await api.delete(`/api/loisirs${id}`);
    return res.data;
  }
);

const loisirSlice = createSlice({
  name: "loisir",
  initialState,
  reducers: {
    viderListe: (st: LoisirState) => {
      st.dbLoisirs = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getLoisirs.pending, (st) => {
        st.loading = true;
        st.error = null;
      })
      .addCase(getLoisirs.fulfilled, (st, act: PayloadAction<LoisirOption[]>) => {
        st.loading = false;
        st.dbLoisirs = act.payload;
        st.error = null;
      })
      .addCase(getLoisirs.rejected, (st, act) => {
        st.loading = false;
        st.error = act.error.message || null;
      })
      .addCase(addLoisir.pending, (st) => {
        st.loading = true;
        st.error = null;
      })
      .addCase(addLoisir.fulfilled, (st, act) => {
        st.loading = false;
        st.dbLoisirs.push(act.payload);
        st.error = null;
      })
      .addCase(addLoisir.rejected, (st, act) => {
        st.loading = false;
        st.error = act.error.message || null;
      })
      .addCase(updateLoisir.pending, (st) => {
        st.loading = true;
        st.error = null;
      })
      .addCase(updateLoisir.fulfilled, (st, act) => {
        st.loading = false;
        const id = st.dbLoisirs.findIndex(x => x.id === act.payload.id);
        if (id !== -1) st.dbLoisirs.splice(id, 1, act.payload.newLoisir);
        st.error = null;
      })
      .addCase(updateLoisir.rejected, (st, act) => {
        st.loading = false;
        st.error = act.error.message || null;
      })
      .addCase(deleteLoisir.pending, (st) => {
        st.loading = true;
        st.error = null;
      })
      .addCase(deleteLoisir.fulfilled, (st, act) => {
        st.loading = false;
        st.dbLoisirs = st.dbLoisirs.filter(x => x.id !== act.payload.id);
        st.error = null;
      })
      .addCase(deleteLoisir.rejected, (st, act) => {
        st.loading = false;
        st.error = act.error.message || null;
      });
  },
});

export const { viderListe } = loisirSlice.actions;
export default loisirSlice.reducer;
