const API_SOURCES = {
  dev: "https://localhost:5001/api",
  prod: `/api`,
} as const;

const key = process.env.NODE_ENV == "production" ? "prod" : "dev";
const BASE_URL = API_SOURCES[key];

const ENDPOINTS = {
  LOGIN: "/login",
  REGISTER: "/register",
  HOME: "/",
  JOB_ADS: "/job-ads",
  JOB_AD_DETAILS: "/job-ads/$adId/details",
  EDIT_JOB_AD: "/job-ads/$adId/edit",
  NEW_JOB_AD: "/job-ads/new",
  BROWSE_JOB_ADS: "/job-ads/browse",
  MANAGE_JOB_ADS: "/job-ads/manage",
  USERS: "/users",
  SETTINGS: "/settings",
  PROFILE_SETTINGS: "/settings/profile",
  SECURITY_SETTINGS: "/settings/security",
  APPEARANCE_SETTINGS: "/settings/appearance",
  TERMS: "/terms-of-service",
} as const;

/**
 * Below endpoints do not require authentication.
 * Auth token will not be sent in the request header.
 *  @readonly
 */
const OPEN_ENDPOINTS = [
  "/",
  ENDPOINTS.LOGIN,
  ENDPOINTS.REGISTER,
  ENDPOINTS.BROWSE_JOB_ADS,
  ENDPOINTS.APPEARANCE_SETTINGS,
] as const;

export { API_SOURCES, BASE_URL, OPEN_ENDPOINTS, ENDPOINTS };
