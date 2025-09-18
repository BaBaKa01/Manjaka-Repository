import type { FieldError } from "react-hook-form";

type InputFieldProps = {
  label: string;
  type?: string;
  placeholder?: string;
  error?: FieldError;
  register: any;
};

export default function InputField({ label, type = "text", placeholder, error, register }: InputFieldProps) {
  return (
    <div className="input-field">
      <label>{label}</label>
      <input type={type} placeholder={placeholder} {...register} />
      {error && <p className="input-error">{error.message}</p>}
    </div>
  );
}
