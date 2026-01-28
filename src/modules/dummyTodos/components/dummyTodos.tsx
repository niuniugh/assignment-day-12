import type { DummyTodosProps } from "@/modules/types/dummyTodosProps";
import { useDummyTodos } from "../hooks/useDummyTodos";

export const DummyTodos = ({ username }: DummyTodosProps) => {
	const { data, isLoading, isError, error } = useDummyTodos();

	if (isLoading) {
		return (
			<div>
				<p className="text-blue-400 animate-pulse items-center justify-center h-screen flex">
					Loading dummy todos...
				</p>
			</div>
		);
	}

	if (isError) {
		return (
			<div>
				<p className="text-red-500 flex h-screen items-center justify-center">
					{error.message}
				</p>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-100 p-6">
			<header className="mx-auto max-w-2xl rounded-xl bg-white p-6 shadow">
				<h1 className="mb-4 text-2xl font-bold text-gray-800">
					{username}'s Dummy Todo List
				</h1>
				<ul>
					{data?.map((todo) => (
						<li
							key={todo.id}
							className="flex items-center justify-between rounded-lg border p-3 hover:bg-gray-50"
						>
							<div>
								<p className="font-medium text-gray-800">{todo.title}</p>
								<p className="text-xs text-gray-400">
									Created at:{""}
									{new Date(todo.createdAt).toLocaleString()}
								</p>
							</div>
							<span
								className={`rounded-full px-3 py-1 text-xs font-semibold ${
									todo.completed
										? "bg-green-100 text-green-700"
										: "bg-yellow-100 text-yellow-700"
								}`}
							>
								{todo.completed ? "Completed" : "Pending"}
							</span>
						</li>
					))}
				</ul>
			</header>
		</div>
	);
};
