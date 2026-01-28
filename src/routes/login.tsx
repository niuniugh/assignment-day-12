import { createFileRoute, Link } from "@tanstack/react-router";
import { useId, useState } from "react";
import { useLogin } from "@/modules/auth/hooks/useLogin";

export const Route = createFileRoute("/login")({
	component: RouteComponent,
});

function RouteComponent() {
	const [identifier, setIdentifier] = useState("");
	const [password, setPassword] = useState("");

	const identifierId = useId();
	const passwordId = useId();

	const { mutate: submitLogin, isPending } = useLogin();

	const isDisabled = isPending || !identifier || !password;

	function handleSubmitForm(event: React.FormEvent) {
		event.preventDefault();

		if (isDisabled) return;

		submitLogin({ identifier, password });
	}

	return (
		<div className="flex h-screen items-center justify-center bg-gray-100">
			<form
				className=" w-full max-w-sm space-y-6 rounded-xl bg-white p-6 shadow"
				onSubmit={handleSubmitForm}
			>
				<section className="text-center">
					<h3>Sign In</h3>
					<p>Please login to continue</p>
				</section>

				<section className="space-y-4">
					<div className="space-y-1">
						<label htmlFor={identifierId}>Username or email</label>
						<input
							id={identifierId}
							type="text"
							value={identifier}
							onChange={(e) => {
								setIdentifier(e.target.value);
							}}
						/>
					</div>

					<div className="space-y-1">
						<label htmlFor={passwordId}>Password</label>
						<input
							id={passwordId}
							type="password"
							value={password}
							onChange={(e) => {
								setPassword(e.target.value);
							}}
						/>
					</div>

					<button
						disabled={isDisabled}
						type="submit"
						className={`w-full rounded-lg py-2 text-sm font-semibold transition
            ${
							isDisabled
								? "cursor-not-allowed bg-gray-300 text-gray-500"
								: "bg-blue-600 text-white hover:bg-blue-700"
						}`}
					>
						<span className="inline-flex items-center gap-2">
							{isPending && (
								<span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
							)}
							{isPending ? "Logging in..." : "Login"}
						</span>
					</button>
				</section>
				<section className="text-center">
					<p>
						Don't have an account?{""}
						<Link
							to="/register"
							className="font-medium text-blue-600 hover:underline"
						>
							Sign up
						</Link>
					</p>
				</section>
			</form>
		</div>
	);
}
