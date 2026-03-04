import Input from "./Input";

export default {
  title: "Shared/Input",
  component: Input,
};

export const Default = {
  args: {
    value: "",
    placeholder: "Придумайте пароль",
    onChange: () => {},
    type: "text",
  },
};

export const Error = {
  args: {
    value: "",
    placeholder: "Придумайте пароль",
    onChange: () => {},
    type: "text",
    error: true,
  },
};
