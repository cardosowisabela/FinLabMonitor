import React from "react";
import "./Button.css";

export const CustomButton = ({
  onClick,
  children,
  type = "button",
  variant = "primary",
}) => {
  return (
    <button type={type} className={`btn btn-${variant}`} onClick={onClick}>
      {children}
    </button>
  );
};
