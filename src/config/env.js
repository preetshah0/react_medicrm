function requireEnv(key) {
  const raw = import.meta.env[key];
  const value = typeof raw === "string" ? raw.trim() : "";
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const ENV = {
  API_BASE_URL: requireEnv("VITE_API_BASE_URL"),
  APP_NAME: requireEnv("VITE_APP_NAME"),
  APP_ENV: requireEnv("VITE_APP_ENV"),
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
};

export default ENV;
