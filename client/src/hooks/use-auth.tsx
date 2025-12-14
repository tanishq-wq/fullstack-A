import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useToast } from "@/hooks/use-toast";

type User = {
  id: string;
  name: string;
  email: string;
  avatar?: string;
};

type AuthContextType = {
  user: User | null;
  isLoading: boolean;
  login: (data: any) => Promise<void>;
  register: (data: any) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  useEffect(() => {
    // Mock checking for existing session
    const storedUser = localStorage.getItem("auth_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (data: any) => {
    setIsLoading(true);
    // Mock API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock successful login
    if (data.email === "demo@example.com" && data.password === "password") {
      const mockUser = {
        id: "1",
        name: "Demo User",
        email: "demo@example.com",
        avatar: "https://github.com/shadcn.png",
      };
      setUser(mockUser);
      localStorage.setItem("auth_user", JSON.stringify(mockUser));
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in.",
      });
      setLocation("/dashboard");
    } else {
      toast({
        variant: "destructive",
        title: "Invalid credentials",
        description: "Please check your email and password.",
      });
    }
    setIsLoading(false);
  };

  const register = async (data: any) => {
    setIsLoading(true);
    // Mock API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: data.name,
      email: data.email,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}`,
    };

    setUser(newUser);
    localStorage.setItem("auth_user", JSON.stringify(newUser));
    toast({
      title: "Account created",
      description: "Welcome to TaskFlow!",
    });
    setLocation("/dashboard");
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("auth_user");
    toast({
      title: "Logged out",
      description: "See you next time!",
    });
    setLocation("/login");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
