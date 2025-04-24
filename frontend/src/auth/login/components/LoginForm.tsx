"use client";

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
};

const LoginForm = ({
  email,
  password,
  setEmail,
  setPassword,
  onSubmit,
  error,
}: LoginFormProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Card
        header={
            <div className="flex items-center justify-center">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-indigo-700">Log in</h2>
              <p className="text-gray-600">Access your account</p>
            </div>
            <div className=" h-20 w-20 flex items-center justify-center">
              <img src="../logo.png" alt="Logo" />
            </div>
            </div>
        }
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-6"
      >
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <FloatLabel htmlFor="email" className="text-gray-700 font-medium">
              Email
            </FloatLabel>
            <div className="flex items-center border border-gray-300 rounded-lg focus-within:ring-2 focus-within:ring-blue-500">
              <i className="pi pi-envelope px-3 text-gray-500" />
              <InputText
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full p-3 focus:outline-none text-center"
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
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full p-3 focus:outline-none text-center"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-100 text-red-700 text-sm text-center">
              {error}
            </div>
          )}

            <div className="flex justify-center">
            <CustomButton
              label="Log in"
              type="submit"
              className={`py-3 px-6 rounded-lg text-white transition duration-300 ${
              !email || !password
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-black"
              }`}
              icon="pi pi-arrow-right"
              iconPos="right"
              iconClassName="ml-2" // Add margin to the left of the icon
              loading={false}
              disabled={!email || !password}
              tooltip="Log in to your account"
              tooltipOptions={{ position: "bottom" }}
            />
            </div>
        </form>
      </Card>
    </div>
  );
};

export default LoginForm;
