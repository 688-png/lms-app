import { Routes, Route, Navigate } from "react-router-dom";
import SidebarLayout from "../components/layout/SidebarLayout";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Profile from "../pages/Profile";

import Dashboard from "../pages/Dashboard";
import CourseHub from "../pages/CourseHub";

import BackendAICourse from "../pages/courses/BackendAICourse";
import DevOpsAICourse from "../pages/courses/DevOpsAICourse";
import TestingAICourse from "../pages/courses/TestingAICourse";
import SystemDesignAICourse from "../pages/courses/SystemDesignAICourse";
import FrontendAIInteractive from "../pages/courses/FrontendAIInteractive";

import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRoutes() {
  return (
    <Routes>

      {/* PUBLIC */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* APP LAYOUT */}
      <Route element={<ProtectedRoute><SidebarLayout /></ProtectedRoute>}>

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<CourseHub />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/courses/frontend-ai" element={<FrontendAIInteractive />} />
        <Route path="/courses/backend-api-ai" element={<BackendAICourse />} />
        <Route path="/courses/devops-ai" element={<DevOpsAICourse />} />
        <Route path="/courses/testing-ai" element={<TestingAICourse />} />
        <Route path="/courses/system-design-ai" element={<SystemDesignAICourse />} />

      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
