export interface RegisterFormValues {
	username: string;
	email: string;
	password: string;
}

export interface RegisterFormErrors {
	email: string | null;
	password: string | null;
}

export interface RegisterFormTouched {
	email: boolean;
	password: boolean;
}

export interface RegisterSchema {
	email: string;
	password: string;
	username: string;
}

export interface RegisterResponse {
	message: string;
}
