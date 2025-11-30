import React from "react";
import Label from "../atoms/Label";
import Input from "../atoms/Input";
import ErrorHint from "../atoms/ErrorHint";

export interface InputGroupProps {
  id: string;
  label: string;
  value?: string;
  placeholder?: string;
  error?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const InputGroup: React.FC<InputGroupProps> = ({
  id,
  label,
  value,
  placeholder,
  error,
  onChange
}) => {
  return (
    <div className="flex flex-col gap-1 w-full">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} value={value} placeholder={placeholder} onChange={onChange} />
      <ErrorHint message={error} />
    </div>
  );
};

export default InputGroup;
