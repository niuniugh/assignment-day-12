import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast";
import type { LoginResponse, LoginSchema } from "@/modules/types/login";

const LOGIN_URL = "http://localhost:8000/auth/login";

export const useLogin = () => {
	const navigate = useNavigate();

	return useMutation<LoginResponse, Error, LoginSchema>({
		mutationKey: ["login"],
		mutationFn: async ({ identifier, password }) => {
			const res = await fetch(LOGIN_URL, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ identifier, password }),
			});

			const data = await res.json();

			if (!res.ok) {
				throw new Error(data.message || "Login failed");
			}

			return data;
		},
		onSuccess: (data) => {
			localStorage.setItem("token", data.data.accessToken);
			toast.success("Login success!");
			setTimeout(() => {
				navigate({ to: "/" });
			}, 500);
		},
		onError: () => {
			toast.error("Invalid credentials");
		},
	});
};
