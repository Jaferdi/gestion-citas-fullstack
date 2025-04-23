import { Button } from "primereact/button"; // ✅ Este es el botón real que quieres extender
import React from "react";

interface ButtonProps {
  label?: string;
  icon?: string;
  iconPos?: "left" | "right" | "top" | "bottom";
  iconClassName?: string;
  tooltip?: string;
  disabled?: boolean;
  loading?: boolean;
  loadingIcon?: string;
  visible?: boolean;
  className?: string;
  style?: React.CSSProperties;
  linkClassName?: string;
  pt?: any;
  ptOptions?: any;
  children?: React.ReactNode;
  type?: "button" | "submit" | "reset";
  size?: "small" | "large";
  severity?:string;
  text?: boolean;
  outlined?: boolean;
  raised?: boolean;
  rounded?: boolean;
  tooltipOptions?: any;
  onClick?: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}

const CustomButton: React.FC<ButtonProps> = ({
  label,
  icon,
  iconPos = "left",
  loading = false,
  disabled = false,
  severity = "",
  text = false,
  outlined = false,
  rounded = false,
  raised = false,
  tooltip,
  className = "",
  onClick,
  tooltipOptions,
  type = "button",
  ...rest
}) => {
  return (
    <Button
      label={label}
      icon={icon}
      iconPos={iconPos}
      loading={loading}
      disabled={disabled}
      severity={["primary", "secondary", "success", "info", "warning", "help", "danger", "contrast"].includes(severity) ? severity as "secondary" | "success" | "info" | "warning" | "help" | "danger" | "contrast" : undefined}
      text={text}
      outlined={outlined}
      rounded={rounded}
      raised={raised}
      tooltip={tooltip}
      type={type}
      tooltipOptions={tooltipOptions}
      className={className}
      onClick={onClick}
      {...rest}
    />
  );
};

export default CustomButton;
