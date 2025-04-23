import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  style?: React.CSSProperties;
  header?: React.ReactNode;
  footer?: React.ReactNode;
  title?: string;
  subTitle?: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({
  title,
  subTitle,
  header,
  footer,
  children,
  className = '',
  ...rest
}) => {
  console.log('Card rendered');
  return (
    <div className={`bg-white p-6 rounded-lg shadow-lg ${className}`} {...rest}>
      <div className="text-center">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p className="text-sm text-gray-500">{subTitle}</p>
        <div className="text-sm text-gray-500">{header}</div>
      </div>
      <div className="mt-6">{children}</div>
      <div className="mt-6">{footer}</div>
    </div>
  );
};

export default Card;
