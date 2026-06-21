import { cookiesHelper } from "@/src/helper/cookiesHelper";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

export interface LoginRequest {
  userName: string;
  password: string;
  captchaCode: string;
  guid: string;
}

export const useLogin = () => {
  return useMutation({
    mutationFn: async (data: LoginRequest) => {
      const response = await axios.post(
        "https://api.hidigimenu.com/Authentication/v1/Authentication/Singin",
        data,
        { headers: { Accept: "*/*" } }
      );

      const token = response.data?.result?.token;
      if (token) {
        cookiesHelper.set("token", token, 3);
      }

      return response.data;
    },
  });
};
