import React from "react";

export interface ErrorHintProps {
  message?: string;
}

const ErrorHint: React.FC<ErrorHintProps> = ({ message }) => {
  if (!message) return null;

  return <p className="text-xs text-red-500 mt-1">{message}</p>;
};

export default ErrorHint;
