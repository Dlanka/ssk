"use client";

import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { LoginFormData } from "@/schemas/login.schema";
import AuthLayout from "../components/AuthLayout";
import Form from "./components/Form";
import { getErrorMessage } from "@/utils/error-handler";
import { LoginService } from "@/services/auth/login.service";

export default function LoginPage() {
  const router = useRouter();

  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      return LoginService.login(data);
    },
    onSuccess: (res) => {
      if (!res.data.userId) return;

      // Redirect to onboarding wizard if not completed
      if (!res.data.isOnboardingCompleted) {
        router.push("/onboarding-wizard");
        return;
      }

      // Redirect to dashboard
      router.push("/");
      // Add any success handling here (e.g., redirect, store token, etc.)
    },
    onError: (error) => {
      const errorMessage = getErrorMessage(
        error,
        "An unexpected error occurred. Please try again."
      );
      toast.error(errorMessage);
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (
    <AuthLayout
      title="Welcome back!"
      imageUrl="/images/auth/login/model.png"
      isLoading={loginMutation.isPending}
    >
      <Form onSubmit={onSubmit} isSubmitting={loginMutation.isPending} />
    </AuthLayout>
  );
}
