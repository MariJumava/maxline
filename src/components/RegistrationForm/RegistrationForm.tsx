import { useState } from "react";
import { useForm } from "react-hook-form";
import { ReactComponent as EyeOpen } from "../../assets/icons/openEye.svg";
import { ReactComponent as EyeClosed } from "../../assets/icons/closeEye.svg";

import styles from "./RegistrationForm.module.css";
import Button from "../shared/button/Button";
import Checkbox from "../shared/checkbox/Checkbox";
import Input from "../shared/input/Input";
import InputPhone from "../shared/inputPhone/InputPhone";
import {
  registrationSchema,
  RegistrationFormValues,
} from "../../schemas/registrationSchema";

export default function RegistrationForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
    reset,
} = useForm<RegistrationFormValues>({
    mode: "onSubmit",
    defaultValues: {
      phone: "+375 ",
      password: "",
      acceptRules: true,
      acceptBonus: true,
    },
});

  const onSubmit = (data: RegistrationFormValues) => {
    setServerError("");

    try {
      registrationSchema.validateSync(data, { abortEarly: false });
    } catch (err) {
      const validationError = err as { inner?: Array<{ path?: string; message: string }> };
      validationError.inner?.forEach((issue) => {
        if (issue.path) {
          setError(issue.path as keyof RegistrationFormValues, { message: issue.message });
        }
      });
      return;
    }

    setServerError("Пользователь с таким номером телефона уже существует");
    reset(
      {
        ...data,
        password: "",
      },
      { keepErrors: false }
    );
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h2 className={styles.title}>Регистрация</h2>

      <div className={styles.group}>
        <InputPhone<RegistrationFormValues>
          register={register}
          name="phone"
          label="Номер телефона"
          placeholder="+375"
          registerOptions={{
            validate: (value) => {
              try {
                registrationSchema.validateSyncAt("phone", { phone: value });
                return true;
              } catch {
                return "Введите корректный номер телефона";
              }
            },
          }}
          error={errors.phone?.message}
        />
      </div>

      <div className={styles.group}>
        <Input<RegistrationFormValues>
          register={register}
          name="password"
          label="Пароль"
          placeholder="Придумайте пароль"
          type={showPassword ? "text" : "password"}
          registerOptions={{
            required: "Пароль должен содержать минимум 6 символов",
            minLength: {
              value: 6,
              message: "Пароль должен содержать минимум 6 символов",
            },
          }}
          error={errors.password?.message}
          rightElement={
            <button
              type="button"
              className={styles.eye}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Скрыть пароль" : "Показать пароль"}
            >
              {showPassword ? <EyeOpen /> : <EyeClosed />}
            </button>
          }
        />
      </div>

      <div className={styles.checkboxes}>
        <Checkbox<RegistrationFormValues>
          register={register}
          name="acceptRules"
          registerOptions={{
            required: "Необходимо принять правила и политику конфиденциальности",
          }}
          error={errors.acceptRules?.message}
          label={
            <>
              Мне больше 21 года.<br />
              Я согласен и принимаю{" "}
              <a href="/rules" className={styles.link}>
                «Правила приема ставок»
              </a>{" "}
              и{" "}
              <a href="/privacy-policy" className={styles.link}>
                «Политику конфиденциальности»
              </a>
            </>
          }
        />

        <Checkbox<RegistrationFormValues>
          register={register}
          name="acceptBonus"
          label="Я принимаю участие и согласен с условиями бонуса"
        />
      </div>

      <Button type="submit">Регистрация</Button>

      {serverError && (
        <p className={styles.serverError}>{serverError}</p>
      )}
    </form>
  );
}