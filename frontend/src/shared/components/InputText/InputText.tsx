import React from 'react';

interface InputTextProps extends React.InputHTMLAttributes<HTMLInputElement> {
    id: string; 
    value: string; 
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; 
}

const InputText: React.FC<InputTextProps> = ({
  id,
  value,
  onChange,
  className = '',
  placeholder = '',
  ...rest
}) => {
  console.log("InputText rendered"); // Debugging line to check if the component is re-rendering unnecessarily
  return (
    <div className={`bg-white p-6 rounded-lg shadow-lg ${className}`} {...rest}>
      <input
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="border border-gray-300 p-2 rounded"
      />
      
    </div>
  );
};

export default InputText;
