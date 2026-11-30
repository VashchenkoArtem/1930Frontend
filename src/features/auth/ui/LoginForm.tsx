import { useForm } from "react-hook-form";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useLoginMutation } from "../api/authApi";

type LoginValues = {
  email: string;
  password: string;
};

export function LoginForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({ mode: "onChange" });

  const [loginUser, { isLoading }] = useLoginMutation();

  async function onSubmit(data: LoginValues) {
    try {
      await loginUser(data).unwrap();
    } catch (error) {
      const apiError = error as FetchBaseQueryError;
      let message = "Не вдалося увійти. Спробуйте ще раз.";

      if (apiError.status === 401) {
        message = "Неправильний email або пароль";
      } else if (apiError.status === "FETCH_ERROR" ||
                 apiError.status === "TIMEOUT_ERROR") {
        message = "Не вдалося з'єднатися із сервером";
      } else if (typeof apiError.status === "number" &&
                 apiError.status >= 500) {
        message = "Помилка сервера. Спробуйте пізніше";
      }

      setError("root", { message });
    }
  }

  return (
    <form className="login-form" noValidate
      onSubmit={handleSubmit(onSubmit)}>
      <h2>Вхід</h2>
      <input type="email" placeholder="Email"
        {...register("email", {
          required: "Введіть email",
          maxLength: {
            value: 254,
            message: "Email занадто довгий",
          },
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Некоректний email",
          },
        })}
      />
      {errors.email && (
        <p className="form-error">{errors.email.message}</p>
      )}
      <input type="password" placeholder="Пароль"
        {...register("password", {
          required: "Введіть пароль",
        })}
      />
      {errors.password && (
        <p className="form-error">{errors.password.message}</p>
      )}
      {errors.root && (
        <p className="form-error">{errors.root.message}</p>
      )}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Виконується вхід..." : "Увійти"}
      </button>
    </form>
  );
}