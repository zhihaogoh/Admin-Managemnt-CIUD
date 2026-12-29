import {
  apiGet,
  apiPost,
  setAccessToken,
} from "../service/api";

export const handleLogin = async (email, password) => {
  const response = await apiPost("/admin_login", { email, password });
  if (!response.access_token) {
    throw new Error("Login response is missing access_token");
  }
  setAccessToken(response.access_token);
  return response;
};

export const getUser = async () => {
  try {
    const response = await apiGet("/admin");
    return response.user ?? response.data ?? response;
  } catch (error) {
    if (error.status === 401) {
      setAccessToken(null);
    }
    throw error;
  }
};
