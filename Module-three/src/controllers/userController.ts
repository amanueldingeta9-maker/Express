import { Request, Response } from "express";
import * as userService from "../services/userService";

export async function getUserById(req: Request, res: Response) {
  try {
    const user = await userService.findUserById(Number(req.params.id));
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
}

export async function createUser(req: Request, res: Response) {
  try {
    const { name, email } = req.body;
    const user = await userService.createUser(name, email);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: "Invalid input" });
  }
}
