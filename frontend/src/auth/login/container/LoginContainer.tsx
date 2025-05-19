"use client";

import { useState } from "react";
import LoginForm from "../components/LoginForm";
import { useAuthStore } from "@/store/useAuth";
import useLoginAuthStaff from "../hooks/UseLoginStaff";
import useLoginAuthUsers from "../hooks/UseLoginUsers";
import { useRouter } from "next/navigation";

const LoginFormContainer = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isStaffLogin, setIsStaffLogin] = useState(true);
  const { setAccessToken, setRefreshToken, getUserRole } = useAuthStore();
  const { login: loginStaff } = useLoginAuthStaff();
  const { login: loginUser } = useLoginAuthUsers();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError(
        isStaffLogin
          ? "DNI and password are required"
          : "Email and password are required"
      );
      return;
    }

    try {
      const login = isStaffLogin ? loginUser : loginStaff;
      const response = await login(email, password);
      console.log("Response:", response);

      if (response?.token?.accessToken) {
        setAccessToken(response.token.accessToken);

        if (response.token.refreshToken) {
          setRefreshToken(response.token.refreshToken);
        }

        const role = getUserRole();
        const routes: Record<string, string> = {
          admin: "/dashboard/admin",
          staff: "/dashboard/staff",
          ciudadano: "/dashboard/users",
        };
        router.push(role && routes[role] ? routes[role] : "/login");
      } else {
        setError("Login failed. Please try again.");
      }
    } catch (err: any) {
      setError("Invalid credentials. Please try again.");
      console.log("Error:", err);
    }
  };

  return (
    <LoginForm
      email={email}
      password={password}
      setEmail={setEmail}
      setPassword={setPassword}
      onSubmit={handleSubmit}
      error={error}
      setError={setError}
      isStaffLogin={isStaffLogin}
      setIsStaffLogin={setIsStaffLogin}
    />
  );
};

export default LoginFormContainer;
