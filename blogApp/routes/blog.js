const express = require("express");
const router = express.Router();

// import controller
const { createComment } = require("../controllers/CommentController");
const { createPost , getAllPosts } = require("../controllers/PostController");
const { likePost ,unlikePost} = require("../controllers/LikeTemp");


// Mapping Create 
router.post("/comments/create", createComment);
router.post("/posts/create", createPost);
router.get("/posts",getAllPosts);
router.post("/likes/like",likePost);
router.post("/likes/unlike",unlikePost);


//Export 
module.exports = router;