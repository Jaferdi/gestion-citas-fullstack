"use client";

import { useState } from "react";
import CustomButton from "@/shared/components/Button/Button";
import Card from "@/shared/components/Card/Card";
import FloatLabel from "@/shared/components/Label/Label";
import InputText from "@/shared/components/InputText/InputText";
import Image from "next/image";

type LoginFormProps = {
  email: string;
  password: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  setPassword: React.Dispatch<React.SetStateAction<string>>;
  onSubmit: (e: React.FormEvent) => void;
  error: string | null;
  isStaffLogin?: boolean;
  setIsStaffLogin?: React.Dispatch<React.SetStateAction<boolean>>;
  setError?: React.Dispatch<React.SetStateAction<string | null>>;
};

const LoginForm = ({
  email,
  password,
  setEmail,
  setPassword,
  onSubmit,
  error,
  isStaffLogin = true,
  setIsStaffLogin,
  setError,
}: LoginFormProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const toggleLoginMode = () => {
    if (setIsStaffLogin) {
      setIsStaffLogin(!isStaffLogin);
      setEmail("");
      setPassword("");
      if (setError) {
        setError(null);
      }
    }
  };

  const currentMode = isStaffLogin;

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4 w-full">
      <Card
        header={
          <div className="flex items-center justify-center">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-indigo-700">
                {currentMode ? "User Login" : "Staff Login"}
              </h2>
              <p className="text-sm text-gray-600">
                {currentMode ? "Access your account" : "Access Staff account"}
              </p>
            </div>
            <div className="h-16 w-16 flex items-center justify-center">
             <Image 
                src="/logo.png" 
                alt="Logo" 
                width={64} 
                height={64}
                priority
              />
            </div>
          </div>
        }
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-5"
      >
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <FloatLabel
              htmlFor={currentMode ? "dni" : "email"}
              className="text-gray-700 font-medium"
            >
              {currentMode ? "DNI" : "Email"}
            </FloatLabel>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
              <i
                className={`pi ${
                  currentMode ? "pi-id-card" : "pi-envelope"
                } px-3 text-gray-500`}
              />
              <InputText
                id={currentMode ? "dni" : "email"}
                type={currentMode ? "text" : "email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  currentMode ? "Enter your DNI" : "example@email.com"
                }
                className="w-full p-2 focus:outline-none text-center"
              />
            </div>
          </div>

          <div>
            <FloatLabel
              htmlFor="password"
              className="text-gray-700 font-medium"
            >
              Password
            </FloatLabel>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
              <i className="pi pi-lock px-3 text-gray-500" />
              <InputText
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-2 focus:outline-none text-center"
              />
              <CustomButton
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-3 py-2 text-gray-500 hover:text-gray-700 focus:outline-none"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <i
                  className={`pi ${showPassword ? "pi-eye-slash" : "pi-eye"}`}
                />
              </CustomButton>
            </div>
          </div>

          {error && (
            <div className="p-2 rounded-lg bg-red-100 text-red-700 text-sm text-center">
              {error}
            </div>
          )}

          <div className="flex justify-center">
            <CustomButton
              type="submit"
              className={`py-2 px-4 rounded-lg text-white transition duration-300 ${
                !email || !password
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-black"
              }`}
              loading={false}
              disabled={!email || !password}
              tooltip={
                currentMode
                  ? "Log in to your account"
                  : "Log in to your staff account"
              }
              tooltipOptions={{ position: "bottom", offset: [0, 8] }}
            >
              <span className="flex items-center">
                {currentMode ? "Log in" : "Log in as Staff"}
                <i className="pi pi-arrow-right ml-2" />
              </span>
            </CustomButton>
          </div>
        </form>
        <div className="flex flex-col items-center pt-2 space-y-2">
          <div className="w-full border-t border-gray-200"></div>
          <CustomButton
            label={
              currentMode ? "Switch to Staff Login" : "Switch to User Login"
            }
            type="button"
            className="py-2 px-4 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition duration-300"
            onClick={toggleLoginMode}
          />
        </div>
      </Card>
    </div>
  );
};

export default LoginForm;
