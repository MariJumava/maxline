import { FieldValues, Path, RegisterOptions, UseFormRegister } from "react-hook-form";
import styles from "./Checkbox.module.css";

interface CheckboxProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  name: Path<T>;
  registerOptions?: RegisterOptions<T, Path<T>>;
  label: React.ReactNode;
  error?: string;
}

export default function Checkbox<T extends FieldValues>({
  register,
  name,
  registerOptions,
  label,
  error,
}: CheckboxProps<T>) {
  return (
    <div className={styles.formCheckbox}>
      <label className={styles.formCheckboxLabel}>
        <input
          type="checkbox"
          className={styles.formCheckboxInput}
          {...register(name, registerOptions)}
        />
        <span className={styles.formCheckboxBox}>✓</span>
        <span className={styles.formCheckboxText}>{label}</span>
      </label>
      {error ? <span className={styles.formCheckboxError}>{error}</span> : null}
    </div>
  );
}