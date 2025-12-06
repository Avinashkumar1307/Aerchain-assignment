import React from 'react';

const Select = ({
  label,
  error,
  options,
  className = '',
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-gray-700">{label}</label>
      )}
      <select
        className={`input text-sm font-medium cursor-pointer ${
          error ? 'border-red-500 focus:ring-red-500' : ''
        } transition-all duration-200 hover:border-gray-400`}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-600 font-medium animate-fade-in">{error}</span>}
    </div>
  );
};

export default Select;
