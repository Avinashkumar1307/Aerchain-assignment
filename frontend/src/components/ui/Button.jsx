import React from 'react';

const Button = ({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  className = '',
  icon,
  ...props
}) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'btn-danger',
    ghost: 'btn hover:bg-gray-100 hover:shadow-md',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${variants[variant]} ${
        disabled ? 'opacity-50 cursor-not-allowed transform-none hover:scale-100' : ''
      } flex items-center gap-1.5 group text-sm ${className}`}
      {...props}
    >
      {icon && (
        <span className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12 group-active:scale-90">
          {icon}
        </span>
      )}
      {children && <span className="font-semibold">{children}</span>}
    </button>
  );
};

export default Button;
