import { FormProvider, useForm } from "react-hook-form";
import Field from "./Field";
import CTAButton from "@/components/CTAButton";
import { loginSchema, type LoginType } from "../schemas";
import { Link } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import useLogin from "../hooks/useLogin";
import ErrorSpan from "./ErrorSpan";

const LoginForm = () => {
  const methods = useForm<LoginType>({
    defaultValues: { "email-address": "", password: "" },
    resolver: zodResolver(loginSchema),
  });

  const login = useLogin();

  const onSubmit = (data: LoginType) => {
    const creds = { email: data["email-address"], password: data.password };
    login.send(creds);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit, (errors) =>
          console.log("validation errors: ", errors),
        )}
        className="bg-overlay-700 overflow-hidden rounded-xl px-6 py-10  flex flex-col gap-6 w-[90vw] max-w-100 text-paragraph"
      >
        <h1 className="font-bold text-2xl text-heading">Log in</h1>
        <div className="w-full flex flex-col gap-4">
          <Field
            registration={methods.register("email-address")}
            type="email"
          />
          <Field registration={methods.register("password")} type="password" />
        </div>
        <CTAButton
          className="bg-accent-red-900 hover:bg-accent-red-500"
          type="submit"
        >
          Log in
        </CTAButton>
        <span className="text-xs font-medium">
          New to Gemflix?{" "}
          <Link to="/signup" className="underline">
            Sign up now
          </Link>
        </span>
        <ErrorSpan condition={Boolean(login.globalError)}>
          {login.globalError?.message ?? ""}
        </ErrorSpan>
      </form>
    </FormProvider>
  );
};

export default LoginForm;
