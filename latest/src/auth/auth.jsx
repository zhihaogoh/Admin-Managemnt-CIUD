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

export const getAdmin = async () => {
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
export const handleLogout = async () => {
  try {
    const response = await apiPost("/admin_logout");
    setAccessToken(null);
    console.log("Logout successful:", response);
  } catch (error) {
    if (error.status === 401) {
      setAccessToken(null);
      return;
    }
    console.error("Logout error:", error);
    throw error;
  }
};
export const getProfile = async () => {
  try {
    const response = await apiGet("/admin");
    console.log(response);
    return response.admin;
  } catch (error) {
    console.error("Get profile error", error);
  }
};

export const updateProfile = async ({
  first_name,
  last_name,
  email,
  phone_number,
}) => {
  try {
    const response = await apiPost("/edit_admin", {
      first_name,
      last_name,
      email,
      phone_number,
    });
    return response.admin;
  } catch (error) {
    console.error("update profile error", error);
    throw error;
  }
}

export const changePassword = async ({
  current_password,
  new_password,
  new_password_confirmation,
}) => {
  try {
    const response = await apiPost("/edit_admin_password", {
      current_password,
      new_password,
      new_password_confirmation,
    });
    console.log("Password changed successfully:", response);
    return response;
  } catch (error) {
    console.error("Error changing password:", error);
    throw error;
  }
};