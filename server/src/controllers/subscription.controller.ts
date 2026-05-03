import { Request, Response } from "express";
import { users } from "../utils/db";

export const upgradeToPro = (req: Request, res: Response) => {
  const authUser = (req as any).user;

  const user = users.find((u) => u.id === authUser.id);

  if (!user) {
    return res.status(401).json({
      message: "User not found"
    });
  }

  user.plan = "pro";

  res.json({
    message: "User upgraded to Pro",
    plan: user.plan
  });
};