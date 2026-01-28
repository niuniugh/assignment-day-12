import { useQuery } from "@tanstack/react-query";
import type { Profile } from "@/modules/types/profile";

export const useProfile = () => {
	return useQuery<Profile>({
		queryKey: ["profile"],
		queryFn: async () => {
			const token = localStorage.getItem("token");
			const res = await fetch("http://localhost:8000/profile/me", {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			});

			const data = await res.json();
			return data.data;
		},
	});
};
