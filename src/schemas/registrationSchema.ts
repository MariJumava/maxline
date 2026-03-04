import * as yup from "yup";

export const registrationSchema = yup.object({
  phone: yup
    .string()
    .trim()
    .required("Введите корректный номер телефона")
    .matches(
      /^\+375\s?\d{2}\s?\d{2,3}\s?\d{2}\s?\d{2}$/,
      "Введите корректный номер телефона"
    ),
  password: yup
    .string()
    .required("Пароль должен содержать минимум 6 символов")
    .min(6, "Пароль должен содержать минимум 6 символов"),
  age21: yup
    .boolean()
    .oneOf([true], "Подтвердите, что вам больше 21 года"),
  acceptRules: yup
    .boolean()
    .oneOf([true], "Необходимо принять правила и политику конфиденциальности"),
  acceptBonus: yup.boolean(),
});

export type RegistrationFormValues = yup.InferType<typeof registrationSchema>;