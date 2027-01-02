import {
  apiDelete,
  apiGet,
  apiPost,
  setAccessToken,
} from "../service/api";

//login
export const handleLogin = async (email, password) => {
  const response = await apiPost("/admin_login", { email, password });
  if (!response.access_token) {
    throw new Error("Login response is missing access_token");
  }
  setAccessToken(response.access_token);
  return response;
};
//get header admin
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
//logout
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
//get profile
export const getProfile = async () => {
  try {
    const response = await apiGet("/admin");
    console.log(response);
    return response.admin;
  } catch (error) {
    console.error("Get profile error", error);
  }
};

//update profile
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

//admin change password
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

//list admin
export const getListAdmin = async () => {
  try {
    const response = await apiGet("/admins");
    // console.log(response);
    return response;
  } catch (error) {
    console.error("Get profile error", error);
  }
}

//list user
export const getListUser = async () => {
  try {
    const response = await apiGet("/users");
    // console.log(response);
    return response;
  } catch (error) {
    console.error("Get profile error", error);
  }
}

//add admin
export const handleRegisterAdmin = async ({
  first_name,
  last_name,
  email,
  password,
  status,
  admin_role,
  phone_number
}) => {
  const response = await apiPost("/admin", {
    first_name,
    last_name,
    email,
    password,
    status,
    admin_role,
    phone_number
  });
  console.log("Add admin successful", response);
  return response;
};

//delete admin
export const deleteAdmin = async (id) => {
  try {
    const response = await apiDelete(`/admin/${encodeURIComponent(id)}`);
    return response;
  } catch (error) {
    console.error("Error deleting admin:", error);
    throw error;
  }
};

export const getAdminId = async (id) => {
  try {
    const response = await apiGet(`/admin/${encodeURIComponent(id)}`);
    return response.admin;
  } catch (error) {
    if (error.status === 401) {
      setAccessToken(null);
    }
    throw error;
  }
};

export const updateAdmin = async ({
  admin_id,
  status,
  admin_role,
}) => {
  try {
    const response = await apiPost(`/admin/${admin_id}`, {
      status,
      admin_role,
    });
    return response.admin;
  } catch (error) {
    console.error("update profile error", error);
    throw error;
  }
}

export const getUserId = async (id) => {
  try {
    const response = await apiGet(`/users/${encodeURIComponent(id)}`);
    console.log("Get user by ID successful:", response);
    return response.user;
  } catch (error) {
    if (error.status === 401) {
      setAccessToken(null);
    }
    throw error;
  }
};