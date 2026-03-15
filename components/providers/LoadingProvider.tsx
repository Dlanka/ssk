"use client";

import React from "react";

// Context for sharing loading state
const LoadingContext = React.createContext<{
  isLoading: boolean;
}>({
  isLoading: false,
});

export const useLayoutLoading = () => React.useContext(LoadingContext);

interface LoadingProviderProps {
  children: React.ReactNode;
  isLoading: boolean;
}

/**
 * LoadingProvider Component
 *
 * Provides loading state to child components via React Context.
 * Use the `useLayoutLoading` hook in child components to access the loading state.
 *
 * @example
 * ```tsx
 * <LoadingProvider isLoading={isLoading}>
 *   {children}
 * </LoadingProvider>
 * ```
 */
export const LoadingProvider: React.FC<LoadingProviderProps> = ({
  children,
  isLoading,
}) => {
  return (
    <LoadingContext.Provider value={{ isLoading }}>
      {children}
    </LoadingContext.Provider>
  );
};
