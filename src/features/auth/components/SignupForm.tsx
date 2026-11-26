import { FormProvider, useForm } from "react-hook-form";
import FormField from "./FormField";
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
        className="bg-overlay-700 rounded-xl px-6 py-10 flex flex-col gap-6 w-[90vw] max-w-100 text-paragraph"
      >
        <h1 className="font-bold text-2xl text-heading">Sign up</h1>
        <div className="w-full flex flex-col gap-4">
          <FormField registration={methods.register("username")} type="text" />
          <FormField
            registration={methods.register("password")}
            type="password"
          />
          <FormField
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
