import { Request, Response, NextFunction } from "express";
import { users } from "../utils/db";

export const subscriptionMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authUser = (req as any).user;

  const user = users.find((u) => u.id === authUser.id);

  if (!user) {
    return res.status(401).json({
      message: "User not found"
    });
  }

  if (user.plan === "free" && user.usageCount >= 5) {
    return res.status(403).json({
      message: "Free plan limit reached. Upgrade to Pro."
    });
  }

  user.usageCount += 1;

  next();
};