import { PUBLIC_API_URL } from "$env/static/public";

export class ApiError extends Error {
	status: number;

	constructor(status: number, message: string) {
		super(message);
		this.status = status;
	}
}

export function getToken(): string | null {
	if (typeof window === "undefined") return null;
	return localStorage.getItem("token");
}

export function setToken(token: string | null) {
	if (typeof window === "undefined") return;
	if (token) {
		localStorage.setItem("token", token);
	} else {
		localStorage.removeItem("token");
	}
}

type ApiOptions = RequestInit & {
	auth?: boolean;
};

export async function apiFetch<T = unknown>(path: string, options: ApiOptions = {}): Promise<T> {
	const { auth = true, ...init } = options;
	const headers = new Headers(init.headers);
	if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
		headers.set("Content-Type", "application/json");
	}
	if (auth) {
		const token = getToken();
		if (token) headers.set("Authorization", `Bearer ${token}`);
	}

	const res = await fetch(`${PUBLIC_API_URL}${path}`, { ...init, headers });
	if (!res.ok) {
		let message = res.statusText;
		try {
			const body = await res.json();
			message = body.error ?? body.message ?? message;
		} catch {
			// ignore
		}
		throw new ApiError(res.status, message);
	}

	if (res.status === 204) return undefined as T;
	return (await res.json()) as T;
}

export async function uploadFile(module: string, file: File): Promise<{ uuid: string; filename: string }> {
	const { upload_url, uuid } = await apiFetch<{ upload_url: string; uuid: string }>(
		`/api/upload-url/${module}`,
		{ method: "POST" }
	);
	await fetch(upload_url, { method: "PUT", body: file });
	return { uuid, filename: file.name };
}
