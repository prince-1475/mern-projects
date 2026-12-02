// import model

const Post = require("../modules/postModel");
const Comment = require("../modules/commentModel");


// business logic
exports.createComment = async (req, res) => {
    try {
        // fetch data from req body 

        const { post, user, body } = req.body;
        //create commment objeect
        const comment = new Comment({
            post, user, body
        });

        //save the new comment into the data base 

        const savedComment = await comment.save();

        // find the post by ID , add the new comments to its comments array  


        const updatedPost = await Post.findByIdAndUpdate(post, { $push: { comments: savedComment._id } }, { new: true })

            .populate("comments") // populate the comments array with comment ducument
            .exec();
        res.json()({
            post: updatedPost,
        });
    }
    catch (error) {
        return res.status(500).json({
            error: "Error While Creating comment",
        });
    }
};