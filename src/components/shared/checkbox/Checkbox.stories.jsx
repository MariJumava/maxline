import Checkbox from "./Checkbox";
import { useForm } from "react-hook-form";

function CheckboxStoryTemplate(args) {
  const { register } = useForm({
    defaultValues: {
      agreement: args.defaultChecked ?? false,
    },
  });

  return <Checkbox {...args} register={register} name="agreement" />;
}

export default {
  title: "Shared/Checkbox",
  component: Checkbox,
};

export const Unchecked = {
  render: (args) => <CheckboxStoryTemplate {...args} />,
  args: {
    defaultChecked: false,
    label: "Мне больше 21 года",
  },
};

export const Checked = {
  render: (args) => <CheckboxStoryTemplate {...args} />,
  args: {
    defaultChecked: true,
    label: "Я принимаю участие и согласен с условиями бонуса",
  },
};
