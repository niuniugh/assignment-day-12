import { Loader } from "lucide-react";
import { useProfile } from "../hooks/useProfile";

export const Profile = () => {
	const { data, isLoading, isError, error } = useProfile();

	if (isLoading) {
		return <Loader className="animate-spin" />;
	}

	if (isError) {
		return <p>Error: {(error as Error).message}</p>;
	}

	if (!data) {
		return <p>No profile data found</p>;
	}

	return <div>{data.username}</div>;
};
