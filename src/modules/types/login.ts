export interface LoginSchema {
	identifier: string; // Sudah ubah LoginSchema di Backend
	password: string;
}

export interface LoginResponse {
	message: string;
	data: {
		accessToken: string;
	};
}
