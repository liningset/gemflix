import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type AuthState = "loading" | "authenticated" | "unauthenticated";

const initialState: { authState: AuthState } = {
  authState: "loading",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    changeAuthState: (state, action: PayloadAction<AuthState>) => {
      if (
        !["loading", "authenticated", "unauthenticated"].includes(
          action.payload,
        )
      )
        return state;
      state.authState = action.payload;
    },
  },
});

export const { changeAuthState } = authSlice.actions;
export default authSlice.reducer;
