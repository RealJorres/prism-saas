import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./authContext";

/* Public pages */
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

/* Role Dashboards */
import SuperAdminDashboard from "./pages/superadmin/Dashboard";

import AdminDashboard from "./pages/admin/Dashboard";

import TeacherDashboard from "./pages/teacher/Dashboard";
import TeacherClasses from "./pages/teacher/Classes";
import TeacherGrades from "./pages/teacher/Grades";
import TeacherAttendance from "./pages/teacher/Attendance";
import TeacherDocuments from "./pages/teacher/Documents";

import StudentDashboard from "./pages/student/Dashboard";
import StudentGrades from "./pages/student/Grades"
import StudentBilling from "./pages/student/Billing"
import StudentDocuments from "./pages/student/Documents"
import StudentClasses from "./pages/student/Classes"


import ParentDashboard from "./pages/parent/Dashboard";

/* Admin pages reuse */
import AdminStudents from "./pages/admin/Students";
import AdminStudentView from "./pages/admin/StudentView";

/* Misc */
function Protected({ children, allowedRoles }) {
  const { token, role, loading } = useAuth();
  if (loading) return <div className="p-6">Loading...</div>;
  if (!token) return <Navigate to="/" replace />;
  if (allowedRoles && !allowedRoles.includes(role)) return <div className="p-6">Unauthorized</div>;
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register />} />

          <Route path="/superadmin/dashboard" element={
            <Protected allowedRoles={["superadmin"]}><SuperAdminDashboard /></Protected>} />

          <Route path="/admin/dashboard" element={
            <Protected allowedRoles={["admin"]}><AdminDashboard /></Protected>} />
          <Route path="/admin/students" element={
            <Protected allowedRoles={["admin"]}><AdminStudents /></Protected>} />
          <Route path="/admin/students/:id" element={
            <Protected allowedRoles={["admin"]}><AdminStudentView /></Protected>} />

          {/* TEACHER */}
          <Route path="/teacher/dashboard" element={
            <Protected allowedRoles={["teacher"]}><TeacherDashboard /></Protected>} />
          <Route path="/teacher/classes" element={
            <Protected allowedRoles={["teacher"]}><TeacherClasses /></Protected>} />
          <Route path="/teacher/grades" element={
            <Protected allowedRoles={["teacher"]}><TeacherGrades /></Protected>} />
          <Route path="/teacher/attendance" element={
            <Protected allowedRoles={["teacher"]}><TeacherAttendance /></Protected>} />
          <Route path="/teacher/documents" element={
            <Protected allowedRoles={["teacher"]}><TeacherDocuments /></Protected>} />

          {/* STUDENT */}
          <Route path="/student/dashboard" element={
            <Protected allowedRoles={["student"]}><StudentDashboard /></Protected>} />
          <Route path="/student/grades" element={
            <Protected allowedRoles={["student"]}><StudentGrades /></Protected>} />
          <Route path="/student/classes" element={
            <Protected allowedRoles={["student"]}><StudentClasses /></Protected>} />
          <Route path="/student/documents" element={
            <Protected allowedRoles={["student"]}><StudentDocuments /></Protected>} />
          <Route path="/student/billing" element={
            <Protected allowedRoles={["student"]}><StudentBilling /></Protected>} />

          {/* PARENT */}
          <Route path="/parent/dashboard" element={
            <Protected allowedRoles={["parent"]}><ParentDashboard /></Protected>} />

          <Route path="*" element={<div className="p-6">Page not found</div>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
