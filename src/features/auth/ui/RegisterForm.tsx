import { useForm } from "react-hook-form";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { useRegisterMutation } from "../api/authApi";

type RegisterValues = {
    email: string;
    password: string;
}

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<RegisterValues>({ mode: "onChange" });

  const [registerUser, { isLoading, isSuccess }] = useRegisterMutation();

  async function onSubmit(data: RegisterValues) {
    try {
      await registerUser(data).unwrap();
      reset();
    } catch (error) {
      const apiError = error as FetchBaseQueryError;
      let message = "Не вдалося зареєструватися";

      if (apiError.status === 409) {
        message = "Користувач із таким email вже існує";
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
    <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
      <h2>Реєстрація</h2>
      <input
        type="email"
        placeholder="Email"
        required
        {...register("email")}
      />
      <input
        type="password"
        placeholder="Пароль"
        required
        {...register("password")}
      />
      {errors.root && (
        <p className="form-error">{errors.root.message}</p>
      )}
      {isSuccess && (
        <p>Реєстрацію завершено. Тепер можна увійти.</p>
      )}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Реєстрація..." : "Зареєструватися"}
      </button>
    </form>
  );
}