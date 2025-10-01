// src/modules/user/user.controller.ts
import { Request, Response } from "express";
import { createUserService } from "./user.service";
import { parseCreateUserDTO } from "./user.dto";

export async function createUserController(req: Request, res: Response) {
	try {
		const dto = parseCreateUserDTO(req.body);
		await createUserService(dto.username, dto.password);

		return res.status(200).json({
			status: 200,
			message: "El usuario se creó correctamente"
		});
	} catch (err: any) {
		if (err?.status === 400) {
			return res.status(400).json(err);
		}
		if (err?.code === "USER_EXISTS") {
			return res.status(409).json({ status: 409, message: "El usuario ya existe" });
		}
		console.error(err);
		return res.status(500).json({ status: 500, message: "Error interno" });
	}
}