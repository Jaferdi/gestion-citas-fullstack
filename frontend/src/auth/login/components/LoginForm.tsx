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
    <div className="flex align-items-center justify-content-center min-h-screen">
      <div className="w-full" style={{ maxWidth: '30rem' }}>
        <Card className="bg-black-alpha-70 shadow-2 border-round-xl p-4">
          <div className="text-center mb-5">
            <h2 className="text-2xl font-bold text-dark mb-2">Bienvenido 👋</h2>
            <p className="text-100">Accede a tu cuenta</p>
          </div>
              <FloatLabel htmlFor="email" className="text-600">
                Correo electrónico
              </FloatLabel>
              <InputText
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@correo.com"
                className=""
              />
              <FloatLabel htmlFor="password" className="">
                Contraseña
              </FloatLabel>
              <InputText
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full"
              />

            {error && (
              <div className="bg-red-100 text-red-700 border-round text-center text-sm">
                {error}
              </div>
            )}

            <CustomButton
              label="Iniciar sesión"
              type="submit"
              className="p-button-success p-button-sm w-full"
              icon="pi pi-sign-in"
              iconPos="right"
              loading={false}
              disabled={!email || !password}
              severity="info"
              raised={true}
              tooltip="Iniciar sesión"
              tooltipOptions={{ position: "top" }}
            />

            <div className="text-center mt-3">
              <a href="#" className="text-sm text-600 hover:text-primary no-underline">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
        </Card>
      </div>
    </div>
  );
};

export default LoginForm;
