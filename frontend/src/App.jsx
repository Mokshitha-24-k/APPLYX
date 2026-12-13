
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./components/layout/MainLayout";
import Toast from "./components/common/Toast";

import Overview from "./pages/Overview";
import FindJobs from "./pages/FindJobs";
import Applications from "./pages/Applications";
import MyProfile from "./pages/MyProfile";
import MyResumes from "./pages/MyResumes";
import PlaceholderPage from "./pages/PlaceholderPage";

import useApplicantData from "./hooks/useApplicantData";

import "./App.css";

function AppContent() {
  const {
    profile,
    resumes,
    updateProfile,
    addResume,
    removeResume,
    changeResumeRole,
  } = useApplicantData();

  const [notice, setNotice] = useState("");

  const notify = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  return (
    <>
      <Routes>
        <Route element={<MainLayout profile={profile} />}>
          <Route
            index
            element={
              <Overview
                profile={profile}
                resumes={resumes}
              />
            }
          />

          <Route path="jobs" element={<FindJobs />} />

          <Route
            path="applications"
            element={<Applications />}
          />

          <Route
            path="resumes"
            element={
              <MyResumes
                resumes={resumes}
                addResume={addResume}
                removeResume={removeResume}
                changeResumeRole={changeResumeRole}
                notify={notify}
              />
            }
          />

          <Route
            path="profile"
            element={
              <MyProfile
                profile={profile}
                updateProfile={updateProfile}
                notify={notify}
              />
            }
          />

          <Route
            path="settings"
            element={<PlaceholderPage type="settings" />}
          />
        </Route>
      </Routes>

      <Toast message={notice} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
