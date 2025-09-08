import { Routes, Route, Navigate } from "react-router-dom";
import React from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { store, persistor  } from "./redux/store";

import "./App.css";
import SignIn from "./sign/signIn";
import SignUp from "./sign/signUp";
import Dashboard from "./dashboard/Dashboard";
import { ProtectedRoute, PublicRoute } from "./routes/RouteGuards";

function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Routes>
          {/* Public only (redirects to dashboard if logged in) */}
          <Route
            path="/signin"
            element={
              <PublicRoute>
                <SignIn />
              </PublicRoute>
            }
          />
          <Route
            path="/signup"
            element={
              <PublicRoute>
                <SignUp />
              </PublicRoute>
            }
          />

          {/* Protected only (redirects to signin if not logged in) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Default route */}
          <Route path="*" element={<Navigate to="/signin" replace />} />
        </Routes>
      </PersistGate>
    </Provider>
  );
}

export default App;
