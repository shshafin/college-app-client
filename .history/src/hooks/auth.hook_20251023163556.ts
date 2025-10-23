import { useMutation } from "@tanstack/react-query";
import { loginUser, registerUser } from "../services/AuthService";
import { toast } from "sonner";
import { FieldValues } from "react-hook-form";
import { useRouter } from "next/navigation";

// ! Register User Hook
export const useUserRegistration = () => {
  const router = useRouter();

  return useMutation<any, Error, FieldValues>({
    mutationKey: ["REGISTER_USER"],
    mutationFn: async (userData) => await registerUser(userData),
    onSuccess: () => {
      toast.success("Registration Successful!");
      router.push("/login"); // ✅ navigate to login
    },
    onError: (error) => {
      toast.error(error?.message || "Registration Failed!");
    },
  });
};
// ! Login User Hook
export const useUserLogin = () => {
  return useMutation<any, Error, FieldValues>({
    mutationKey: ["LOGIN_USER"],
    mutationFn: async (userData) => await loginUser(userData),
    onSuccess: () => {
      toast.success("Login Successful!");
    },
    onError: (error) => {
      toast.error(error?.message || "Login Failed!");
    },
  });
};
