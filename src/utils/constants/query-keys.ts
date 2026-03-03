/**
 * @readonly
 * Used to identify cache for queries
 */
const CACHE_KEYS = {
  USERS: "users",
  JOB_ADS: "job-ads",
  JOB_AD_DETAILS: "job-ad-details",
  USER_INFO: "user-info",
  AUTH_USER: "auth-user",
} as const;

/**
 * @readonly
 * These caches will clear once user is logged out
 *
 */
const LOGOUT_CACHE_CLEAR = [] as const;

export { CACHE_KEYS, LOGOUT_CACHE_CLEAR };
