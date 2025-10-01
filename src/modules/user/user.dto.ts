export interface CreateUserDTO {
  username: string;
  password: string;
}

export function parseCreateUserDTO(body: unknown): CreateUserDTO {
	if (typeof body !== "object" || body === null) {
		throw makeBadRequest("Body inválido: se esperaba un objeto JSON.");
	}

	const allowed = new Set(["username", "password"]);
	const keys = Object.keys(body as Record<string, unknown>);

	const hasOnlyAllowed = keys.every(k => allowed.has(k)) && keys.length === 2;
	if (!hasOnlyAllowed) {
		throw makeBadRequest("Body inválido: solo se permiten 'username' y 'password'.");
	}

	const { username, password } = body as Record<string, unknown>;

	if (typeof username !== "string" || typeof password !== "string") {
		throw makeBadRequest("Formato inválido: 'username' y 'password' deben ser string.");
	}

	const u = username.trim();
	const p = password.trim();

	if (!u || !p) {
		throw makeBadRequest("Campos vacíos: 'username' y 'password' no pueden estar vacíos.");
	}

	return { username: u, password: p };
}

function makeBadRequest(message: string) {
  	return { status: 400 as const, message };
}
