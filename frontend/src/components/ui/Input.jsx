import React from 'react';

const Input = ({
  label,
  error,
  className = '',
  type = 'text',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-gray-700">{label}</label>
      )}
      <input
        type={type}
        className={`input text-sm ${
          error ? 'border-red-500 focus:ring-red-500' : ''
        } transition-all duration-200`}
        {...props}
      />
      {error && <span className="text-xs text-red-600 font-medium animate-fade-in">{error}</span>}
    </div>
  );
};

export default Input;
