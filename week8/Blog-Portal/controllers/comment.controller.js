import mongoose from 'mongoose'
import { ApiError, BadRequestError, InternalServerError, NotFoundError, UnauthorizedError } from '../utils/ApiError';
import User from '../models/User.model.js';
import Post from '../models/Post.model.js';
import Comment from '../models/Comment.model.js'

const createComment = async(req,res)=>{
    const {postId}= req.params;
    const id = req.user.id;
    const {content,parentComment=null} = req.body;

    try{
        if(!postId){
            throw new BadRequestError("Post ID is required");
        }
        if(!content ||!content.trim()){
            throw new BadRequestError("Comment cannot be empty");     
          }

        // Find Post if it exists or not
       const post= await Post.findById(postId);
       if(!post || post.isDeleted){
        throw new NotFoundError("Could not Find Post")
       }
       // Check if there is a parent comment
       if(parentComment){
            const parent = await Comment.findById(parentComment);
            if(!parent || !parent.isDeleted){
                throw new NotFoundError("Parent comment not found")
            }
            if(parent.post.toString()!=postId){
                throw new UnauthorizedError("Invalid Parent Comment")
            }
       }
       
       // Create a comment
       const comment = await Comment.create({
            content,
            parentComment,
            author:id,
            post:postId
       });

       if(parentComment){
           await Comment.findByIdAndUpdate(parentComment,{
                $inc: {replyCount:1}
            });
       }

       return res.status(201).json({
        success:true,
        statusCode:201,
        comment
       });


    } catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Could not create comment");
    }

}

const getAllComments = async(req,res)=>{
    const {postId} =req.params;
    let {page=1,limit=10} = req.query;
    try{
        if(!postId){
            throw new BadRequestError("Post ID is required");
        }
        page= Math.max(Number(page),1);
        limit = Math.max(Number(limit),1)

       const skip = (page-1)*limit;

       const comments =  await Comment.find({post:postId,isDeleted:false, parentComment:null})
        .populate("author","name")
        .select("-post -isDeleted")
        .sort({createdAt:-1})
        .skip(skip)
        .limit(limit)


        const totalComments =  await Comment.countDocuments({
            post:postId,
            isDeleted:false,
            parentComment:null
        });
    
    return res.status(200).json({
        success:true,
        statusCode:200,
        comments
    });

    } catch(err){
        if(err instanceof ApiError) throw err
        throw new InternalServerError("Could not Fetch Comments")
    }
}

const getAllReplies = async(req,res)=>{
    const{commentId}= req.params;
    let {page=1,limit=10} =req.query
    try{
        if(!commentId){
            throw new BadRequestError("Comment ID is required");
        }
        page = Math.max(Number(page),1);
        limit = Math.max(Number(limit),1);

        const skip = (page-1)*limit;

        const parent = await Comment.findById(commentId);
        if(!parent && parent.isDeleted){
            throw new NotFoundError("Parent comment not found")
        }

        const replies = await Comment.find({parentComment: commentId,isDeleted:false})
                .populate("author","name")
                .select("-post -isDeleted")
                .sort({createdAt:1})
                .skip(skip)
                .limit(limit)
        
        const totalReplies = await Comment.countDocuments({parentComment: commentId,isDeleted:false})

        return res.status(200).json({
            success:true,
            statusCode:200,
            replies,
            totalReplies,
            currentPage:page,
            totalPages: Math.ceil(totalReplies/limit)
        })

    } catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Could not Fetch Replies");
    }
}

const deleteComment=async(req,res) =>{
    const {commentId} = req.params;
    const userId = req.user.id;
    try{
        if(!commentId){
            throw new BadRequestError("Comment ID is required")
        }

       const comment = await Comment.findById(commentId);
       if(!comment || comment.isDeleted){
        throw new NotFoundError("Could not find comment");
       }
       if(comment.author.toString() !=userId){
        throw new UnauthorizedError("You cannot delete this comment");
       }
       



    } catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Could not Delete Comment");
    }
}

export {createComment,getAllComments,getAllReplies,deleteComment};