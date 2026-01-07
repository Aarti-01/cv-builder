import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import Dashboard from "../features/dashboard/Dashboard";
import Editor from "../features/editor/Editor";
import Layouts from "../features/layouts/Layouts";
import PrivateRoute from "../components/common/PrivateRoute";
import Navbar from "../components/layout/Navbar";
import { isAuthenticated } from "../utils/auth";
import PublicRoute from "../components/common/PublocRoute";
import Profile from "../features/auth/Profile";
import OAuthSuccess from "../features/auth/OAuthSuccess";
import PaymentSuccess from "../features/payments/payments";

function ProtectedLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated()
            ? <Navigate to="/dashboard" replace />
            : <Navigate to="/login" replace />
        }
      />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/register"
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        }
      />
       <Route
        path="/oauth-success"
        element={<OAuthSuccess />}
      />

      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <ProtectedLayout>
              <Dashboard />
            </ProtectedLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <ProtectedLayout>
              <Profile />
            </ProtectedLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/layouts"
        element={
          <PrivateRoute>
            <ProtectedLayout>
              <Layouts />
            </ProtectedLayout>
          </PrivateRoute>
        }
      />

      <Route
        path="/editor/:cvId"
        element={
          <PrivateRoute>
            <ProtectedLayout>
              <Editor />
            </ProtectedLayout>
          </PrivateRoute>
        }
      />

      <Route
  path="/payment-success"
  element={
    <PrivateRoute>
      <ProtectedLayout>
        <PaymentSuccess />
      </ProtectedLayout>
    </PrivateRoute>
  }
/>


    </Routes>
  );
}
