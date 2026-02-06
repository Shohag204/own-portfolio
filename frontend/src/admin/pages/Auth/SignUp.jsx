import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import FormInput from "../../../components/common/FormInput";

function SignUp() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: "onTouched", // Validates as the user types/tabs out
  });

  // Watch password to compare with confirmPassword
  const password = watch("password");

  const onSubmit = async (data) => {};

  return (
    <div className="flex items-center justify-center w-full min-h-screen bg-slate-50 p-4">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader className="text-center relative mb-5">
          <CardTitle className="text-xl font-bold uppercase tracking-tight">
            Create an account
          </CardTitle>
          <div className="absolute rounded-full bottom-0 left-1/2 -translate-x-1/2 bg-primary w-12 h-1"></div>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
            {/* Full Name */}

            <FormInput
              label="Full Name"
              name="fullName"
              type="text"
              placeholder="Enter your name"
              error={errors.fullName?.message}
              {...register("fullName", { required: "Full name is required" })}
            />

            {/* Email */}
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

            {/* Confirm Password */}

            <FormInput
              label="Confirm Password"
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              error={errors.confirmPassword?.message}
              {...register("confirmPassword", {
                required: "Please confirm your password",
                validate: (value) =>
                  value === password || "Passwords do not match",
              })}
            />

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full mt-4"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Sign Up"}
            </Button>
          </form>

          <div className="text-center mt-6 text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/auth/signin"
              className="text-primary hover:underline font-medium"
            >
              Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default SignUp;
