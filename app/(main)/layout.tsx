"use client";

import React from "react";
import MainLayout from "@/components/layout/MainLayout";
import JourneyStartModal from "@/components/ui/Modals/JourneyStartModal";
import { useAuthMe } from "@/hooks";
import { useAuthStore } from "@/stores/auth.store";
import { useRouter } from "next/navigation";
import { LoadingProvider } from "@/components/providers/LoadingProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {
    data: user,
    isLoading: isUserLoading,
    isFetching: isUserFetching,
  } = useAuthMe();
  const setUser = useAuthStore((s) => s.setUser);
  const clearUser = useAuthStore((s) => s.clearUser);
  const authUser = useAuthStore((s) => s.user);
  const router = useRouter();

  React.useEffect(() => {
    const init = async () => {
      clearUser();

      if (isUserLoading || isUserFetching) {
        return;
      }

      if (!user) return;

      if (!user?.isOnboardingCompleted) {
        router.push("/onboarding-wizard");
        return;
      }

      if (!user.userId) {
        router.push("/login");
        return;
      }

      setUser(user);
    };

    init();
  }, [setUser, user, isUserLoading, clearUser, router, isUserFetching]);

  const isLoading = isUserLoading || isUserFetching || !authUser?.userId;

  return (
    <LoadingProvider isLoading={isLoading}>
      <MainLayout>
        {children}
        <JourneyStartModal />
      </MainLayout>
    </LoadingProvider>
  );
}
