const { Router } = require("express");
const postController = require("../controller/post.controller");

const postRouter = Router();

postRouter.get("/all",postController.GET_POSTS);
postRouter.post("/create",postController.CREATE_POST);
postRouter.route("/:id")
.get(postController.GET_POST)
.delete(postController.DELETE_POST)
.put(postController.UPDATE_POST);

module.exports = postRouter;