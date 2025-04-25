"use client";

import { useState } from "react";
import LoginForm from "../components/LoginForm";
import { useAuthStore } from "@/store/useAuth";
import useLoginAuth from "../hooks/UseLogin";

const LoginFormContainer = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setAccessToken } = useAuthStore();
  const { login } = useLoginAuth();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email y contraseña son obligatorios");
      return;
    }

    try {
      
      const response = await login(email, password);
      console.log("Response:", response); // Verificar la respuesta en la consola
      if (response?.token?.accessToken) {
        setAccessToken(response.token.accessToken); 
      }
      else {
        setError("No se pudo iniciar sesión. Por favor, intente nuevamente.");
      }
    } catch (err: any) {
      setError("Credenciales incorrectas. Por favor, intente nuevamente.");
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
    />
  );
};

export default LoginFormContainer;
