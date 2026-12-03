import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/features/auth/authSlice";

const rootReducer = { auth: authReducer };
const store = configureStore({ reducer: rootReducer });

export { rootReducer };
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
