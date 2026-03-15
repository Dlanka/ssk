"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button, InputField } from "@/components/ui";
import { FromGroup } from "@/components/ui/Form";
import { loginSchema, type LoginFormData } from "@/schemas/login.schema";

type FormProps = {
  onSubmit: (data: LoginFormData) => void | Promise<void>;
  isSubmitting?: boolean;
};

const Form = ({ onSubmit, isSubmitting: externalIsSubmitting }: FormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting: formIsSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 md:gap-5"
    >
      {/* Email Input */}
      <FromGroup
        label="Email"
        errorMessage={errors.email?.message || undefined}
      >
        <InputField
          id="email"
          type="email"
          placeholder="Enter your email"
          {...register("email")}
          aria-invalid={errors.email ? "true" : "false"}
        />
      </FromGroup>

      {/* Password Input */}
      <FromGroup
        label="Password"
        errorMessage={errors.password?.message || undefined}
      >
        <InputField
          id="password"
          type="password"
          placeholder="Enter your password"
          {...register("password")}
          aria-invalid={errors.password ? "true" : "false"}
        />
      </FromGroup>

      {/* Log in Button */}
      <div className="mt-4 md:mt-6">
        <Button
          type="submit"
          label="Log in"
          size="md"
          variant="filled"
          tone="primary"
          shape="square"
          className="w-full"
          disabled={externalIsSubmitting ?? formIsSubmitting}
        />
      </div>

      {/* Sign Up Link */}
      <div>
        <span className="text-neutral-variant-400 text-sm">
          Don&apos;t have an account?{" "}
        </span>
        <a
          href="#"
          className="text-primary-500 text-sm font-medium hover:text-primary-600"
        >
          Sign Up
        </a>
      </div>
    </form>
  );
};

export default Form;
