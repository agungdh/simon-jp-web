import { apiFetch, getToken, setToken } from "./api";
import type { UserResponse } from "./types";

type AuthState = {
	token: string | null;
	user: UserResponse | null;
	loading: boolean;
};

let state = $state<AuthState>({
	token: typeof window !== "undefined" ? getToken() : null,
	user: null,
	loading: false,
});

export function auth() {
	return {
		get token() {
			return state.token;
		},
		get user() {
			return state.user;
		},
		get loading() {
			return state.loading;
		},
		get isAdmin() {
			return state.user?.role === "admin";
		},
		async login(username: string, password: string) {
			state.loading = true;
			try {
				const res = await apiFetch<{ token: string; user: UserResponse }>("/api/login", {
					method: "POST",
					body: JSON.stringify({ username, password }),
					auth: false,
				});
				state.token = res.token;
				state.user = res.user;
				setToken(res.token);
				return res.user;
			} finally {
				state.loading = false;
			}
		},
		async hydrate() {
			if (!state.token) return;
			state.loading = true;
			try {
				const res = await apiFetch<{ user: UserResponse }>("/api/user");
				state.user = res.user;
			} catch {
				this.logout();
			} finally {
				state.loading = false;
			}
		},
		async logout() {
			try {
				if (state.token) await apiFetch("/api/logout", { method: "POST" });
			} finally {
				state.token = null;
				state.user = null;
				setToken(null);
			}
		},
	};
}
