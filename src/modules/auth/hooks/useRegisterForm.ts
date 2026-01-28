import { useEffect, useState } from "react";
import type {
	RegisterFormErrors,
	RegisterFormTouched,
	RegisterFormValues,
} from "@/modules/types/register";

export function useRegisterForm() {
	const [values, setValues] = useState<RegisterFormValues>({
		username: "",
		email: "",
		password: "",
	});

	const [errors, setErrors] = useState<RegisterFormErrors>({
		email: null,
		password: null,
	});

	const [touched, setTouched] = useState<RegisterFormTouched>({
		email: false,
		password: false,
	});

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{6,}$/;

	useEffect(() => {
		if (!touched.email) return;

		if (values.email === "") {
			setErrors((e) => ({ ...e, email: null }));
			return;
		}

		if (!emailRegex.test(values.email)) {
			setErrors((e) => ({
				...e,
				email: "Email format is invalid",
			}));
		} else {
			setErrors((e) => ({ ...e, email: null }));
		}
	}, [values.email, touched.email]);

	useEffect(() => {
		if (!touched.password) return;

		if (values.password === "") {
			setErrors((e) => ({ ...e, password: null }));
			return;
		}

		if (!passwordRegex.test(values.password)) {
			setErrors((e) => ({
				...e,
				password:
					"Password must be at least has 6 characters with combinations of letters, numbers, and symbols",
			}));
		} else {
			setErrors((e) => ({ ...e, password: null }));
		}
	}, [values.password, touched.password]);

	const isFormValid =
		!!values.username &&
		!!values.email &&
		!!values.password &&
		!errors.email &&
		!errors.password;

	return {
		values,
		errors,
		touched,
		setValues,
		setTouched,
		isFormValid,
	};
}
