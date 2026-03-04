import { useState } from "react";
import { FieldValues, Path, RegisterOptions, UseFormRegister } from "react-hook-form";
import styles from "./InputPhone.module.css";

interface InputPhoneProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  name: Path<T>;
  registerOptions?: RegisterOptions<T, Path<T>>;
  placeholder?: string;
  error?: string;
  label?: string;
}

export default function InputPhone<T extends FieldValues>({
  register,
  name,
  registerOptions,
  placeholder,
  error,
  label,
}: InputPhoneProps<T>) {
  const [isFocused, setIsFocused] = useState(false);
  const registration = register(name, registerOptions);

  return (
    <div className={styles.formPhoneInput}>
      {label ? <label className={styles.formPhoneInputLabel}>{label}</label> : null}
      <div
        className={`${styles.formPhoneInputWrap} ${
          isFocused ? styles.focused : ""
        } ${error ? styles.error : ""}`}
      >
        <div className={styles.formPhoneInputCountry}>
          <span className={styles.flag}>🇧🇾</span>
        </div>
        <div className={styles.formPhoneInputField}>
          <input
            type="text"
            className={styles.formPhoneInputInput}
            placeholder={placeholder}
            {...registration}
            onFocus={() => setIsFocused(true)}
            onBlur={(e) => {
              setIsFocused(false);
              registration.onBlur(e);
            }}
          />
        </div>
      </div>
      {error ? <span className={styles.formPhoneInputError}>{error}</span> : null}
    </div>
  );
}