"use client";

import { useState } from "react";

interface InputFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  validate?: (value: string) => string | null;
  onChange?: (name: string, value: string, isValid: boolean) => void;
}

export default function InputField({
  label,
  name,
  type = "text",
  placeholder = "",
  required = false,
  validate,
  onChange,
}: InputFieldProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setValue(val);

    let err = validate ? validate(val) : null;
    if (required && !val) err = "This field is required";
    setError(err);

    onChange?.(name, val, !err);
  };

  const handleBlur = () => setTouched(true);

  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        className={`w-full rounded-lg border px-3 py-2 text-sm outline-none transition-all ${
          error && touched
            ? "border-red-500 focus:ring-2 focus:ring-red-200"
            : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        }`}
      />
      {touched && error && (
        <span className="text-xs text-red-500 mt-0.5">{error}</span>
      )}
    </div>
  );
}
