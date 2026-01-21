const { Router } = require("express");
const authRouter = require("./auth.routes");
const postRouter = require("./post.routes");
const checkTokenGuard = require("../guard/check.token.guard");

const mainRouter = Router();

// 1. Auth routelari — token talab qilmaydi (himoyasiz)
mainRouter.use("/auth", authRouter);

// 2. Token tekshiruvi — faqat shu joydan keyingi routelar uchun ishlaydi
mainRouter.use(checkTokenGuard);

// 3. Himoyalangan routelar (masalan postlar)
mainRouter.use("/posts", postRouter);

module.exports = mainRouter;