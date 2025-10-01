import { AppDataSource } from "../../config/data-source";
import { User } from "../../entities/User";
import { hashPassword } from "../../utils/hash";

export async function createUserService(username: string, password: string) {
	const repo = AppDataSource.getRepository(User);

	const exists = await repo.findOne({ where: { username } });
	if (exists) throw { code: "USER_EXISTS" };

	const user = repo.create({ username, password: hashPassword(password) });
	return repo.save(user);
}
