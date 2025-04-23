"use client";

import { useState } from "react";
import LoginForm from "../components/LoginForm"; 
import { useAuth } from "@/store/useAuth"; 
import useLoginAuth from "../hooks/UseLogin"; 
const LoginFormContainer = () => {
  console.log("LoginFormContainer rendered");
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { setToken } = useAuth();  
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
      if (response.token) {
        setToken(response.token);  
      } else {
        setError("Failed to log in. Please try again.");
      }
    } catch (err) {
      setError("Invalid credentials. Please try again.");
      console.log(err);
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
