export interface LoginFormState {
  phoneNo: string;
  password: string;
  captcha: string;
  phoneNoError: string;
  passwordError: string;
  captchaError: string;
}
export const initialLoginFormState: LoginFormState = {
  phoneNo: "",
  password: "",
  captcha: "",
  phoneNoError: "",
  passwordError: "",
  captchaError: "",
};
