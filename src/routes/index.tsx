import { createFileRoute } from "@tanstack/react-router";
import { DummyTodos } from "@/modules/dummyTodos/components/dummyTodos";
import { useDummyTodos } from "@/modules/dummyTodos/hooks/useDummyTodos";
import { useProfile } from "@/modules/profile/hooks/useProfile";

export const Route = createFileRoute("/")({
	component: App,
});

function App() {
	const { data: profile, isLoading: profileLoading } = useProfile();

	const { isLoading: todosLoading } = useDummyTodos();

	if (profileLoading || todosLoading) {
		return (
			<p className="text-blue-400 animate-pulse items-center justify-center h-screen flex">
				Loading dummy todos...
			</p>
		);
	}

	return (
		<div>
			<p className="mb-4 text-2xl font-bold text-blue-900 animate-pulse">
				Welcome back, {profile?.username}!
			</p>
			<DummyTodos username={profile?.username} />
		</div>
	);
}
