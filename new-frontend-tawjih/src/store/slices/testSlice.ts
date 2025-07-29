import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface TestState {
  simulateIncompleteRegistration: boolean;
  userOverride: any;
}

const initialState: TestState = {
  simulateIncompleteRegistration: false,
  userOverride: null,
};

const testSlice = createSlice({
  name: 'test',
  initialState,
  reducers: {
    setSimulateIncompleteRegistration: (state, action: PayloadAction<boolean>) => {
      state.simulateIncompleteRegistration = action.payload;
    },
    setUserOverride: (state, action: PayloadAction<any>) => {
      state.userOverride = action.payload;
    },
    resetTest: (state) => {
      state.simulateIncompleteRegistration = false;
      state.userOverride = null;
    },
  },
});

export const { 
  setSimulateIncompleteRegistration, 
  setUserOverride, 
  resetTest 
} = testSlice.actions;

export default testSlice.reducer;
