const Comment = require('../models/commentModel');
const Post = require('../models/postModel');

exports.createComment = async (req, res) => {
    console.log("Request body:", req.body);
    try{
        //fetch the data from body
        const {post, user, body} = req.body;
        //create the comment object
        const comment=new Comment({
            post,user,body
        })
        const savedComment = await comment.save();
        //find the post by Id and add the new comment in the comments array;

        const updatedPost = await Post.findByIdAndUpdate(post, { $push : {comments : savedComment.id}},{new:true})
        // {new : true} is used to show the updated post if we don't use the new :true it will show the old post
        .populate("comments")
        .exec();

        res.json({
            post:updatedPost
        })
    }
    catch(err){
        console.error("Error in creating comment", err);
        return res.status(500).json({
            error:"Error while creating the comment"
        })
    }

}