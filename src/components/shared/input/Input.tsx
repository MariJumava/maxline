import { ReactNode, useState } from "react";
import { FieldValues, Path, RegisterOptions, UseFormRegister } from "react-hook-form";
import styles from "./Input.module.css";

interface InputProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  name: Path<T>;
  registerOptions?: RegisterOptions<T, Path<T>>;
  placeholder?: string;
  error?: string;
  label?: string;
  type?: "text" | "password";
  rightElement?: ReactNode;
}

export default function Input<T extends FieldValues>({
  register,
  name,
  registerOptions,
  placeholder,
  error,
  label,
  type = "text",
  rightElement,
}: InputProps<T>) {
  const [isFocused, setIsFocused] = useState(false);
  const registration = register(name, registerOptions);

  return (
    <div className={styles.formInputPass}>
      {label ? <label className={styles.formInputPassLabel}>{label}</label> : null}
      <div
        className={`${styles.formInputPassField} ${
          isFocused ? styles.focused : ""
        } ${error ? styles.error : ""}`}
      >
        <input
          type={type}
          className={styles.formInputPassInput}
          placeholder={placeholder}
          {...registration}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false);
            registration.onBlur(e);
          }}
        />
        {rightElement ? <span className={styles.inputAdornment}>{rightElement}</span> : null}
      </div>
      {error ? <span className={styles.formInputPassError}>{error}</span> : null}
    </div>
  );
}