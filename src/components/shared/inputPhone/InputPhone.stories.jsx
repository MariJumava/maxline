import InputPhone from "./InputPhone";
import { useForm } from "react-hook-form";

function InputPhoneStoryTemplate(args) {
  const { register } = useForm({
    defaultValues: {
      phone: "+375 ",
    },
  });

  return <InputPhone {...args} register={register} name="phone" />;
}

export default {
  title: "Shared/InputPhone",
  component: InputPhone,
};

export const Default = {
  render: (args) => <InputPhoneStoryTemplate {...args} />,
  args: {
    placeholder: "+375 XX XXX XX XX",
  },
};
