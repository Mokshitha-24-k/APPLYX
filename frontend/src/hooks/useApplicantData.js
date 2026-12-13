
import { useEffect, useState } from "react";
import { loadApplicantData, saveApplicantData } from "../services/storageService";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export default function useApplicantData() {
  const [data, setData] = useState(loadApplicantData);

  // Save profile and resumes locally
  useEffect(() => {
    try {
      saveApplicantData(data);
    } catch (error) {
      console.error("Could not save APPLYX data:", error);
    }
  }, [data]);

  // Sync profile with backend
  useEffect(() => {
    const syncProfile = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/profile/`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data.profile),
        });

        if (!response.ok) {
          throw new Error("Profile sync failed");
        }

        console.log("APPLYX profile synced successfully.");
      } catch (error) {
        console.error("Could not sync profile with backend:", error);
      }
    };

    syncProfile();
  }, [data.profile]);

  const updateProfile = (field, value) => {
    setData((current) => ({
      ...current,
      profile: { ...current.profile, [field]: value },
    }));
  };

  const addResume = (resume) => {
    setData((current) => ({
      ...current,
      resumes: [...current.resumes, resume],
    }));
  };

  const removeResume = (id) => {
    setData((current) => ({
      ...current,
      resumes: current.resumes.filter((resume) => resume.id !== id),
    }));
  };

  const changeResumeRole = (id, role) => {
    setData((current) => ({
      ...current,
      resumes: current.resumes.map((resume) =>
        resume.id === id ? { ...resume, role } : resume
      ),
    }));
  };

  return {
    data,
    profile: data.profile,
    resumes: data.resumes,
    updateProfile,
    addResume,
    removeResume,
    changeResumeRole,
  };
}
