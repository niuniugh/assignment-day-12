import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import toast from "react-hot-toast";
import type {
	RegisterResponse,
	RegisterSchema,
} from "@/modules/types/register";
import { api } from "@/utils/api";

export const useRegister = () => {
	const navigate = useNavigate();

	return useMutation<RegisterResponse, Error, RegisterSchema>({
		mutationKey: ["register"],
		mutationFn: async ({ email, password, username }) => {
			const res = await api
				.post("auth/register", {
					json: { email, password, username },
				})
				.json<RegisterResponse>();

			return res;
		},
		onSuccess: () => {
			toast.success("Registering success, please login");
			setTimeout(() => {
				navigate({ to: "/login" });
			}, 500);
		},
		onError: (error) => {
			toast.error(error.message || "Register failed, try again");
		},
	});
};
