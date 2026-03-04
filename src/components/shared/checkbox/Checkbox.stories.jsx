import Checkbox from "./Checkbox";

export default {
  title: "Shared/Checkbox",
  component: Checkbox,
};

export const Unchecked = {
  args: {
    checked: false,
    onChange: () => {},
    label: "Мне больше 21 года",
  },
};

export const Checked = {
  args: {
    checked: true,
    onChange: () => {},
    label: "Я принимаю участие и согласен с условиями бонуса",
  },
};
