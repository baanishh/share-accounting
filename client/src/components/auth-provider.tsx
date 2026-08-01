"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getToken, getRole } from "@/utils/cookies";

interface AuthContextType {
  token: string | undefined;
  role: string | undefined;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({
  token: undefined,
  role: undefined,
  isAuthenticated: false,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [authState, setAuthState] = useState<{
    token: string | undefined;
    role: string | undefined;
  }>({
    token: undefined,
    role: undefined,
  });

  useEffect(() => {
    const token = getToken();
    const role = getRole();

    if (!token) {
      router.replace("/login");
    } else {
      setAuthState({ token, role });
      setLoading(false);
    }
  }, [router]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a3a8f]"></div>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{
        token: authState.token,
        role: authState.role,
        isAuthenticated: !!authState.token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
