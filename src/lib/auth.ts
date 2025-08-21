type User = { email: string };

const LS_TOKEN = "token";
const LS_USER  = "user";

export function isAuthed(): boolean {
    return !!localStorage.getItem(LS_TOKEN);
}

export function getUser(): User | null {
    const raw = localStorage.getItem(LS_USER);
    return raw ? JSON.parse(raw) as User : null;
}

export async function login(email: string, _password: string) {
    // demo-only: accept any email/password
    localStorage.setItem(LS_TOKEN, "demo-token");
    localStorage.setItem(LS_USER, JSON.stringify({ email }));
}

export async function register(email: string, password: string) {
    // demo-only
    return login(email, password);
}

export function logout() {
    localStorage.removeItem(LS_TOKEN);
    localStorage.removeItem(LS_USER);
}
