import { createFileRoute, Link } from "@tanstack/react-router";
import { useId } from "react";
import { useRegister } from "@/modules/auth/hooks/useRegister";
import { useRegisterForm } from "@/modules/auth/hooks/useRegisterForm";

export const Route = createFileRoute("/register")({
	component: RouteComponent,
});

function RouteComponent() {
	const { values, errors, touched, setValues, setTouched, isFormValid } =
		useRegisterForm();

	const usernameId = useId();
	const emailId = useId();
	const passwordId = useId();

	const { mutate: submitRegister, isPending } = useRegister();

	function handleSubmitForm(event: React.FormEvent) {
		event.preventDefault();

		setTouched((t) => ({
			...t,
			email: true,
			password: true,
		}));

		if (!isFormValid) return;

		submitRegister(values);
	}

	const isDisabled = isPending || !isFormValid;

	return (
		<div className="flex h-screen items-center justify-center bg-gray-100">
			<form
				className=" w-full max-w-sm space-y-6 rounded-xl bg-white p-6 shadow"
				onSubmit={handleSubmitForm}
			>
				<section className="text-center">
					<h3>Sign Up</h3>
					<p>Create account to continue</p>
				</section>

				<section className="space-y-4">
					<div className="space-y-1">
						<label htmlFor={usernameId}>Username</label>
						<input
							id={usernameId}
							type="text"
							value={values.username}
							placeholder="type your username here"
							onChange={(e) =>
								setValues((v) => ({ ...v, username: e.target.value }))
							}
						/>
					</div>

					<div className="space-y-1">
						<label htmlFor={emailId}>Email</label>
						<input
							id={emailId}
							type="email"
							value={values.email}
							placeholder="email@domain.com"
							onChange={(e) => {
								setValues((v) => ({ ...v, email: e.target.value }));
								setTouched((t) => ({ ...t, email: true }));
							}}
						/>
						{touched.email && errors.email && (
							<p className="text-xs text-red-500">{errors.email}</p>
						)}
					</div>

					<div className="space-y-1">
						<label htmlFor={passwordId}>Password</label>
						<input
							id={passwordId}
							type="password"
							value={values.password}
							onChange={(e) => {
								setValues((v) => ({ ...v, password: e.target.value }));
								setTouched((t) => ({ ...t, password: true }));
							}}
						/>
						{touched.password && errors.password && (
							<p className="text-xs text-red-500">{errors.password}</p>
						)}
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
							{isPending ? "Registering..." : "Register"}
						</span>
					</button>
				</section>
				<section className="text-center">
					<p>
						Already have an account?{""}
						<Link
							to="/login"
							className="font-medium text-blue-600 hover:underline"
						>
							Login
						</Link>
					</p>
				</section>
			</form>
		</div>
	);
}
