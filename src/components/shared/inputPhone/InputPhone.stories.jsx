import InputPhone from "./InputPhone";

export default {
  title: "Shared/InputPhone",
  component: InputPhone,
};

export const Default = {
  args: {
    value: "+375 ",
    placeholder: "+375 XX XXX XX XX",
    onChange: () => {},
    type: "tel",
  },
};
