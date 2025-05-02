"use client";

import { useState } from "react";
import LoginForm from "../components/LoginForm";
import { useAuthStore } from "@/store/useAuth";
import useLoginAuth from "../hooks/UseLogin";
import { useRouter } from 'next/navigation';

const LoginFormContainer = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setAccessToken, setRefreshToken, getUserRole } = useAuthStore(); // Añadido getUserRole
  const { login } = useLoginAuth();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Email y contraseña son obligatorios");
      return;
    }

    try {
      const response = await login(email, password);
      console.log("Response:", response);
      
      if (response?.token?.accessToken) {
        setAccessToken(response.token.accessToken);
        
        if (response.token.refreshToken) {
          setRefreshToken(response.token.refreshToken);
        }

        // Obtener el rol del usuario y redirigir según el rol
        const role = getUserRole();
        if (role === 'admin') {
          router.push('/'); 
        } else if (role === 'staff') {
          router.push('/staff/dashboard');
        } else {
          router.push('/login'); 
        }
      } else {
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