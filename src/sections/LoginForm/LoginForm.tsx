"use client";

import Button from "@/src/components/Button/Button";
import Input from "@/src/components/Input/Input";
import Image from "next/image";
import React, { FormEvent, useEffect, useState } from "react";
import {
  initialLoginFormState,
  LoginFormState,
} from "../../types/loginFormTypes";
import { useGenerateCaptcha } from "@/src/hooks/useQuery/useGeneratCaptcha";
import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { useLogin } from "@/src/hooks/useMutaion/useLogin";
import { useRouter } from "next/navigation";
import { updateSelectValue } from "@/src/helper/updaterHelper";
import { toast } from "react-toastify";

function LoginForm() {
  const [state, setState] = useState<LoginFormState>(initialLoginFormState);
  const router = useRouter();
  const { data, isPending, refetch } = useGenerateCaptcha();
  const captchaReceivedTime = React.useRef<Date | null>(null);
  const captchaExpirationTime = 2 * 60 * 1000;
  const loginMutation = useLogin();

  const normalizePhoneNo = (phoneNo: string): string | null => {
    const digits = phoneNo.replace(/\D/g, "");
    if (digits.startsWith("09") && digits.length === 11)
      return "+98" + digits.slice(1);
    if (digits.startsWith("9") && digits.length === 10) return "+98" + digits;
    if (digits.startsWith("98") && digits.length === 12) return "+" + digits;

    return null;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let isError = false;
    const newError: Partial<LoginFormState> = {};
    const normalizedPhoneNo = normalizePhoneNo(state.phoneNo);
    if (!state.phoneNo.trim()) {
      newError.phoneNoError = "وارد کردن شماره موبایل الزامی است";
      isError = true;
    } else if (!normalizedPhoneNo) {
      newError.phoneNoError = "شماره موبایل نامعتبر است";
      isError = true;
    }
    if (!state.password.trim()) {
      newError.passwordError = "وارد کردن رمز عبور الزامی است";
      isError = true;
    }
    if (!state.captcha.trim()) {
      newError.captchaError = "وارد کردن کد امنیتی الزامی است";
      isError = true;
    }
    if (isError) {
      setState((prev) => ({ ...prev, ...newError }));
      return;
    }
    const currentTime = Date.now();
    if (
      captchaReceivedTime.current &&
      currentTime - captchaReceivedTime.current.getTime() >
        captchaExpirationTime
    ) {
      toast.error("کد امنیتی منقضی شده است.");
      refetch();
      return;
    }
    loginMutation.mutate(
      {
        userName: normalizedPhoneNo!,
        password: state.password,
        captchaCode: state.captcha,
        guid: data?.result.code,
      },
      {
        onSuccess: (data) => {
          if (data.status === 0 && data.result?.token) {
            router.push("/item-forms");
            toast.success("ورود با موفقیت انجام شد");
          } else {
            toast.error(data.message);
            setState((prev) => ({
              ...prev,
              captcha: "",
              captchaError: "",
              password: "",
              passwordError: "",
              phoneNo: "",
              phoneNoError: "",
            }));
            refetch();
          }
        },
      },
    );
  };

  useEffect(() => {
    if (data) {
      captchaReceivedTime.current = new Date();
    }
  }, [data]);

  return (
    <div className="flex justify-center items-center login--gradient">
      <div className="bg-neutral-50 p-10 border border-zinc-200 rounded-3xl shadow-xl min-w-160">
        <div className="flex flex-col items-center gap-12 pb-12">
          <Image
            src="/logo.svg"
            width={60}
            height={70}
            alt="logo"
            className="rounded-xl"
          />
          <h2 className="text-3xl font-semibold">ورود به حساب کاربری</h2>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
          <Input
            label="شماره موبایل"
            mark="*"
            icon="۹۸ +"
            placeholder="شماره موبایل"
            value={state.phoneNo}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "");
              updateSelectValue(setState, "phoneNo", digits);
              updateSelectValue(
                setState,
                "phoneNoError",
                digits.length > 11
                  ? "تعداد ارقام شماره موبایل بیش از حد مجاز است"
                  : "",
              );
            }}
            error={state.phoneNoError}
          />

          <Input
            label="رمز عبور خود را وارد کنید"
            mark="*"
            type="password"
            placeholder="رمز عبور خود را وارد کنید"
            value={state.password}
            onChange={(e) => {
              updateSelectValue(setState, "password", e.target.value);
              updateSelectValue(setState, "passwordError", "");
            }}
            error={state.passwordError}
          />

          <div>
            {isPending ? (
              <p> در حال بارگذاری ..</p>
            ) : (
              <div className="flex gap-2 items-center">
                <Image
                  src={`data:${data?.result.mimeType};base64, ${data?.result.imageBase64}`}
                  width={150}
                  height={50}
                  alt="captcha"
                />
                <Button
                  className="bg-zinc-400 w-9 h-9 hover:bg-zinc-500"
                  icon={<ArrowPathIcon className="w-6 h-7" />}
                  onClick={() => refetch()}
                  type="button"
                />
              </div>
            )}
          </div>

          <Input
            label="کد امنیتی را وارد کنید"
            mark="*"
            placeholder="کد امنیتی را وارد کنید"
            value={state.captcha}
            onChange={(e) =>
              updateSelectValue(setState, "captcha", e.target.value)
            }
            onClick={() => updateSelectValue(setState, "captchaError", "")}
            error={state.captchaError}
          />

          <Button
            label="ورود"
            type="submit"
            disabled={loginMutation.isPending}
          />
        </form>

        <div className="flex justify-between text-lg font-medium px-1 py-3 text-zinc-500">
          <p className="hover:underline cursor-pointer">
            ورود با رمز یکبار مصرف
          </p>
          <p className="hover:underline cursor-pointer">
            رمز عبور خود را فراموش کردید؟
          </p>
        </div>

        <div className="flex justify-center py-6 text-xl font-medium">
          حساب کاربری ندارید؟
          <span className="pr-2 text-green-700 cursor-pointer font-semibold">
            ایجاد کنید
          </span>
        </div>
      </div>
    </div>
  );
}

export default LoginForm;
