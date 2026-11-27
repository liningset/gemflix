import { FormProvider, useForm } from "react-hook-form";
import Field from "./Field";
import CTAButton from "@/components/CTAButton";
import { signupSchema, type SignupType } from "../schemas";
import { Link } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";

const SignupForm = () => {
  const methods = useForm<SignupType>({
    defaultValues: { username: "", password: "", "confirm-password": "" },
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = () => {
    console.log("submitted");
  };

  return (
    <FormProvider {...methods}>
      <form
        onSubmit={methods.handleSubmit(onSubmit)}
        className="bg-overlay-700 overflow-hidden rounded-xl px-6 py-10 flex flex-col gap-6 w-[90vw] max-w-100 text-paragraph"
      >
        <h1 className="font-bold text-2xl text-heading">Sign up</h1>
        <div className="w-full flex flex-col gap-4">
          <Field registration={methods.register("username")} type="text" />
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
      </form>
    </FormProvider>
  );
};

export default SignupForm;
