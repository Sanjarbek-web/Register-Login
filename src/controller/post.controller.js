const { globalError, ClientError } = require("shokhijakhon-error-handler");
const readDb = require("../utils/readFile");
const writeDb = require("../utils/writeFile");

module.exports={
    async GET_POSTS(req,res){
        try {
            let posts = await readDb("posts");
            return res.json(posts);
        } catch (error) {
            return globalError(error,res);
        }
    },
    async CREATE_POST(req,res){
        try{
            let posts = await readDb("posts");
            let newPost = req.body;
            newPost = {
                id: posts.length ? posts.at(-1).id+1:1,
                ...newPost,
                authorId:req.authorId,
                createdAt: new Date().toLocaleString(),
                updatedAt: null
            };
            posts.push(newPost);
            await writeDb("posts",posts);
            return res.status(201).json({message:"Post successfully created",status:201});
        }catch(error){
            return globalError(error,res);
        }
    },
    async DELETE_POST(req,res){
        try{
            let posts = await readDb("posts");
            let authorId = req.authorId;
            let id = req.params.id;
            let post = posts.find(p=>p.id==id);
            if(!post) throw new ClientError("Post not found",404);
            if(post.authorId != authorId) throw new ClientError("Not allowed to delete this post",403);

            posts = posts.filter(p=>p.id != id);
            await writeDb("posts",posts);
            return res.status(200).json({message:"Post successfully deleted",status:200});
        }catch(error){
            return globalError(error,res);
        }
    },
    async UPDATE_POST(req,res){
        try {
            let post = req.body;
            let posts = await readDb("posts");
            let authorId = req.authorId;
            let id = req.params.id;

            let checkPost = posts.find(p=>p.id==id);
            if(!checkPost) throw new ClientError("Post not found",404);
            if(checkPost.authorId != authorId) throw new ClientError("Not allowed to update this post",403);
            for(let i=0; i<posts.length; i++){
                if(posts[i].id == id){
                    posts[i]={
                        id:posts[i].id,
                        ...post,
                        authorId: posts[i].authorId,
                        createdAt: posts[i].createdAt,
                        updatedAt: new Date().toLocaleString()
                    }
                    break;
                }
            }

            await writeDb("posts",posts);
            return res.status(200).json({message:"Post successfully updated",status:200});
        } catch (error) {
            return globalError(error,res);
        }
    },
    async GET_POST(req,res){
        try {
            let posts = await readDb("posts");
            let id = req.params.id;
            let post = posts.find(p=>p.id==id);

            if(!post) throw new ClientError("Post not found",404);

            return res.json(post);
        } catch (error) {
            return globalError(error,res);
        }
    }
}