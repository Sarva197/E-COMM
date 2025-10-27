import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    name: '',
    email: ''
};

export const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        setProfile(state, action) {
            state.email = action.payload.email;
            state.name = action.payload.name;
        },
    }
});

export const { setProfile } = profileSlice.actions;
export default profileSlice.reducer;