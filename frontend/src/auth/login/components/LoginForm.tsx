"use client";

import CustomButton from "@/shared/components/Button/Button";
import Card from "@/shared/components/Card/Card";
import FloatLabel from "@/shared/components/Label/Label";
import InputText from "@/shared/components/InputText/InputText";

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
        title="Log in"
        subTitle="Access your account"
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg space-y-6"
      >
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <FloatLabel htmlFor="email" className="text-gray-700 font-medium">
              Email
            </FloatLabel>
            <InputText
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <FloatLabel htmlFor="password" className="text-gray-700 font-medium">
              Password
            </FloatLabel>
            <InputText
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-100 text-red-700 text-sm">
              {error}
            </div>
          )}

          <CustomButton
            label="Log in"
            type="submit"
            className="w-full py-3 rounded-lg bg-black text-white hover:bg-blue-700 transition duration-300"
            icon="pi pi-arrow-right"
            iconPos="right"
            loading={false}
            disabled={!email || !password}
            tooltip="Log in to your account"
            tooltipOptions={{ position: "bottom" }}
          />
        </form>
      </Card>
    </div>
  );
};

export default LoginForm;
