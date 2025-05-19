export const getUserDataFromToken = () => {
  try {
    const token = localStorage.getItem("accessToken");

    if (!token) {
      throw new Error("No authentication token found");
    }

    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch (error) {
    console.error("Error extracting user data from token:", error);
    return null;
  }
};
