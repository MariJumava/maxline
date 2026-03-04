import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface RegistrationState {
  phone: string;
  password: string;
  showPassword: boolean;
  acceptRules: boolean;
  acceptBonus: boolean;
  submitted: boolean;
  serverError: string;
}

const initialState: RegistrationState = {
  phone: "",
  password: "",
  showPassword: false,
  acceptRules: true,
  acceptBonus: true,
  submitted: false,
  serverError: "",
};

const registrationSlice = createSlice({
  name: "registration",
  initialState,
  reducers: {
    setPhone(state, action: PayloadAction<string>) {
      state.phone = action.payload;
      state.serverError = "";
    },
    setPassword(state, action: PayloadAction<string>) {
      state.password = action.payload;
    },
    toggleShowPassword(state) {
      state.showPassword = !state.showPassword;
    },
    setAcceptRules(state, action: PayloadAction<boolean>) {
      state.acceptRules = action.payload;
    },
    setAcceptBonus(state, action: PayloadAction<boolean>) {
      state.acceptBonus = action.payload;
    },
    setSubmitted(state, action: PayloadAction<boolean>) {
      state.submitted = action.payload;
    },
    setServerError(state, action: PayloadAction<string>) {
      state.serverError = action.payload;
    },
  },
});

export const {
  setPhone,
  setPassword,
  toggleShowPassword,
  setAcceptRules,
  setAcceptBonus,
  setSubmitted,
  setServerError,
} = registrationSlice.actions;

export default registrationSlice.reducer;