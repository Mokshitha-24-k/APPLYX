import { EMPTY_PROFILE, STORAGE_KEY } from "../utils/constants";

export function loadApplicantData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      profile: { ...EMPTY_PROFILE, ...(saved?.profile || {}) },
      resumes: Array.isArray(saved?.resumes) ? saved.resumes : [],
    };
  } catch {
    return { profile: { ...EMPTY_PROFILE }, resumes: [] };
  }
}

export function saveApplicantData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
