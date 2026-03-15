"use client";

import { Button, InputField } from "@/components/ui";
import { FromGroup } from "@/components/ui/Form";
import React from "react";

const Form = () => {
  return (
    <form className="flex flex-col gap-5">
      {/* Email Input */}
      <FromGroup label="Full Name">
        <InputField
          id="fullName"
          type="text"
          placeholder="Enter your full name"
        />
      </FromGroup>

      {/* Email Input */}
      <FromGroup label="Email">
        <InputField id="email" type="email" placeholder="Enter your email" />
      </FromGroup>

      {/* Password Input */}
      <FromGroup label="Password">
        <InputField
          id="password"
          type="password"
          placeholder="Enter your password"
        />
      </FromGroup>

      {/* Log in Button */}
      <div className="mt-6">
        <Button
          label="Create Account"
          size="md"
          variant="filled"
          tone="primary"
          shape="square"
          className="w-full"
        />
      </div>

      {/* Sign Up Link */}
      <div className="mb-6">
        <span className="text-neutral-variant-400 text-sm">
          Already have an account?{" "}
        </span>
        <a
          href="#"
          className="text-primary-500 text-sm font-medium hover:text-primary-600"
        >
          Login
        </a>
      </div>
    </form>
  );
};

export default Form;
