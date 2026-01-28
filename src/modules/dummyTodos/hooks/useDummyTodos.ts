import { useQuery } from "@tanstack/react-query";
import type { DummyTodo } from "../../types";

const DUMMY_TODOS_URL = "http://localhost:8000/mock-todos?throttle=true";

export function useDummyTodos() {
	return useQuery<DummyTodo[], Error>({
		queryKey: ["mock-todos"],
		queryFn: async () => {
			const res = await fetch(DUMMY_TODOS_URL);

			if (!res.ok) {
				throw new Error("Failed to fetch data");
			}

			const todos: DummyTodo[] = await res.json();
			return todos;
		},
	});
}
