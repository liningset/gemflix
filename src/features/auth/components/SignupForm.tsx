import { FormProvider, useForm } from "react-hook-form";
import Field from "./Field";
import CTAButton from "@/components/CTAButton";
import { signupSchema, type SignupType } from "../schemas";
import { Link } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import useSignup from "../hooks/useSignup";
import ErrorSpan from "./ErrorSpan";

const SignupForm = () => {
  const methods = useForm<SignupType>({
    defaultValues: {
      "email-address": "",
      password: "",
      "confirm-password": "",
    },
    resolver: zodResolver(signupSchema),
  });
  const signup = useSignup();

  const onSubmit = async (data: SignupType) => {
    const creds = { email: data["email-address"], password: data.password };
    signup.send(creds);
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit, (error) =>
          console.log("onError: ", error),
        )}
        className="relative bg-overlay-700 overflow-hidden rounded-xl px-6 py-10 flex flex-col gap-6 w-[90vw] max-w-100 text-paragraph"
      >
        <h1 className="font-bold text-2xl text-heading">Sign up</h1>
        <div className="w-full flex flex-col gap-4">
          <Field
            registration={methods.register("email-address")}
            type="email"
          />
          <Field registration={methods.register("password")} type="password" />
          <Field
            registration={methods.register("confirm-password")}
            type="password"
          />
        </div>
        <CTAButton
          className="bg-accent-red-900 hover:bg-accent-red-500"
          type="submit"
        >
          Create account
        </CTAButton>
        <span className="text-xs font-medium">
          Already have an account?{" "}
          <Link to="/login" className="underline">
            Log in
          </Link>
        </span>
        <ErrorSpan condition={Boolean(signup.globalError)}>
          {signup.globalError?.message ?? ""}
        </ErrorSpan>
      </form>
    </FormProvider>
  );
};

export default SignupForm;
