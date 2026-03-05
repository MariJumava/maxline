import Input from "./Input";
import { useForm } from "react-hook-form";

function InputStoryTemplate(args) {
  const { register } = useForm({
    defaultValues: {
      password: "",
    },
  });

  return <Input {...args} register={register} name="password" />;
}

export default {
  title: "Shared/Input",
  component: Input,
};

export const Default = {
  render: (args) => <InputStoryTemplate {...args} />,
  args: {
    placeholder: "Придумайте пароль",
    type: "password",
  },
};

export const Error = {
  render: (args) => <InputStoryTemplate {...args} />,
  args: {
    placeholder: "Придумайте пароль",
    type: "password",
    error: "Пароль должен содержать минимум 6 символов",
  },
};
