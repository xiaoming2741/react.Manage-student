import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer, PersistConfig } from "redux-persist";
import storage from "redux-persist/lib/storage";
import studentReducer from './studentSlice';

// Define root state type for persist config
interface RootState {
  students: ReturnType<typeof studentReducer>;
}

const persistConfig: PersistConfig<RootState["students"]> = {
  key: "root",
  storage,
};

const persistedReducer = persistReducer(persistConfig, studentReducer);

// Create store
export const store = configureStore({
  reducer: {
    students: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
        ignoredPaths: ["students.register"],
      },
    }),
});

// Persistor
export const persistor = persistStore(store);

// Types for useSelector & useDispatch
export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
