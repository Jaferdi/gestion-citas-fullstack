import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  style?: React.CSSProperties;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  title?: string;
  subTitle?: string;
  children?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  title,
  subTitle,
  header,
  footer,
  children,
  className = "",
  ...rest
}) => {
  return (
    <div
      className={`bg-white shadow-lg rounded-2xl p-8 w-full max-w-md mx-auto ${className}`}
      {...rest}
    >
      {header && <div className="mb-4">{header}</div>}

      <div className="mb-4">
        {title && (
          <h2 className="text-blue-600 text-2xl font-bold mb-1">{title}</h2>
        )}
        {subTitle && <p className="text-gray-600 mb-2">{subTitle}</p>}
      </div>

      <div className="mb-4">{children}</div>

      {footer && <div className="pt-3 border-t border-gray-200">{footer}</div>}
    </div>
  );
};

export default Card;
