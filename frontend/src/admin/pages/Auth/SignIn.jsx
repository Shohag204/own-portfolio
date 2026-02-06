import React from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import FormInput from "../../../components/common/FormInput";

const SignIn = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    // This is where you call your login API (e.g., Supabase, Firebase, or custom Express)
    console.log("Login Attempt:", data);

    // Simulate a delay
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-slate-50 p-4">
      <Card className="w-full max-w-md">
        <div className="flex items-center justify-center  relative">
          <div className=" flex flex-col items-center overflow-hidden  ">
            <div className="font-bold text-xl mb-2">Welcome back</div>
            <div className="w-full max-w-[40rem] h-20 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-full blur-sm"></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-full"></div>
            </div>
          </div>
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[5px] w-3/5 blur-sm"></div>

        <CardContent className="pt-6 -mt-20¿çµ3">
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <FormInput
              label="Email"
              name="email"
              type="email"
              placeholder="Enter your email"
              error={errors.email?.message}
              {...register("email", { required: "Email is required" })}
            />

            {/* Password */}
            <FormInput
              label="Password"
              name="password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register("password", { required: "Password is required" })}
            />

            {/* Sign In Button */}
            <Button
              type="submit"
              className="w-full mt-2"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Authenticating..." : "Sign In"}
            </Button>
          </form>

          {/* Footer Link */}
          <h4 className="text-center mt-6 text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link
              to="/auth/signup"
              className="text-primary hover:underline font-medium"
            >
              Create one
            </Link>
          </h4>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignIn;
