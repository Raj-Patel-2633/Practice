import express from 'express'
import Post from '../models/Post.model.js'
import { ApiError, BadRequestError, InternalServerError, NotFoundError, UnauthorizedError } from '../utils/ApiError.js';


const createPost= async(req,res)=>{
    // Get the content from body
    // Validate the content
    // get the id from the request
    // Create the new instance of the model
    // Send successful response to user
    try{
        let id = req.user.id;
        if(!id){
            throw new UnauthorizedError("Invalid User")
        }
        let {title,content,category,image}= req.body;
        if(!title || !content || !category || !image){
            throw new BadRequestError("All fields are required");
        }

        const new_post = await  new Post.create({
            title,
            content,
            category,
            image,
            author: id
        })
        // if(!new_post){
        //     throw new InternalServerError("Something went wrong")
        // }
        // No need to write this as if model was not created it will throw error itself
        

        return res.status(201).json({
              success: true,
              statusCode: 201,
              message: 'Post created successfully',
              post: new_post
        });

    } catch(err){
        if (err instanceof ApiError) throw err;
        throw new InternalServerError("Failed to create post");
    }
    

};

const getAllPost = async(req,res)=>{
    // Find all the posts using a function in MongoDB
    // Filter out post id title and tags from that
    // return it to user

    try{
        const{page = 1,limit = 10, search ="",category} =req.query;
        page = Number(page);
        limit = Number(limit);
        const skip = (page-1)*limit;

        let query = {};
        if(search){
            query.title= {$regex:search, $options:'i'};
        }
        if(category){
            query.category = category
        }
        
        const all_posts = Post.find({isDeleted:false})
                    .populate("author","name")
                    .select("title category likes image views author createdAt")
                    .sort({createdAt:-1})
                    .skip(skip)
                    .limit(limit);
        const totalPosts = await Post.countDocuments(query);

        return res.status(200).json({
            success:true,
            statusCode:200,
            totalPages: Math.ceil(totalPosts/limit),
            totalPosts,
            all_posts
        });
    } catch(err){
        throw new InternalServerError("Failed to fetch posts");
    }
    
};

const getPost = async(req,res) =>{
    // Fetch the post id from the oarams
    // Check if it is valid or not
    // Find the post based on the id
    // Return the post
    try{
        const {id} = req.params;
        if(!id){
            throw new BadRequestError("All credentials are required");
        }
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new BadRequestError("Invalid Post ID");
        }
        const post = await Post.findById({_id:id,isDeleted:false})
                    .populate("author","name")
                    .select("-isDeleted");
        if(!post){
            throw new NotFoundError("Post not Found Error")
        }
        return res.status(200).json({
            success:true,
            statusCode:200,
            post
        });
    } catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Failed to fetch the post");
    }
};

const updatePost = async(req,res)=>{
    const id= req.user.id;
    const {id:post_id} = req.params;
    const{title,content,category,image} = req.body;
   
    try{
    if(!title||!content||!category){
    throw new BadRequestError("All fields are required");
    }
    if(!post_id){
        throw new BadRequestError("Post ID is required");
    }
  
  const post = await Post.findById(post_id);
  if(!post || post.isDelted){
    throw new NotFoundError("Post not Found")
  }
  if(post.author.toString() != id){
    throw new UnauthorizedError("You are not allowed to update this post")
  }

  post.title = title
  post.content = content
  post.category = category
  if(image)post.image = image
  await post.save();
  
  return res.status(200).json({
    success:true,
    statusCode:200,
    message:"Post Updated Successfully"
  })
    } catch(err){
        if(err instanceof ApiError) throw err
        throw new InternalServerError("Failed to update the post");

    }
};

const deletePost = async(req,res)=>{
    const {id}=req.params;
    const user_id = req.user.id;
    try{
        if(!id){
        throw new BadRequestError("Post ID is  required");
    }
   const post =  await Post.findById(id);
   if(!post || post.isDeleted){
    throw new NotFoundError("Could not Find Post");
   }
   if(post.author.toString()!=user_id){
     throw new UnauthorizedError("You are not allowed to delete this post")
   }

   post.isDeleted = true;

   await post.save();

   return res.status(200).json({
    success:true,
    statusCode:200,
    message:"Post deleted successfully"
   })
    } catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Could not delete the post")
    }
};

const likePost = async(req,res)=>{
    // Get post id from params
    // get id from req.user
    // validate the post id
    // find user based on post id
    // check if id exists in user's likes array
    // If it does , remove it from the likes 
    // Else add it in the likes,
    // Send response to the user

    const {id:post_id} = req.params;
    const user_id=req.user.id;

    try{
        if(!post_id){
            throw new BadRequestError("Post Id is required");
        }
       const post = await Post.findbyId(id);
       if(!post || post.isDelted){
        throw new NotFoundError("Post not Found")
       }
       const index= post.likes.findIndex(like => like.toString() === user_id);
       if(index===-1){
        post.likes.splice(index,1);
       } else{
        post.likes.push(user_id);
       }

       await post.save();

       return res.status(200).json({
        success:true,
        statusCode:200,
        postId:post_id,
        likes:post.likes.length
       })

    } catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Could not like Post")
    }
};

const userPosts = async(req,res) =>{
    // Get user_id from the user
    // 
    try{
        let user_id = req.user.id;
        let {page=1,limit=10} = req.query;
        page=Math.max(Number(page),1);
        limit=Math.max(Number(limit),1);

        const skip = (page-1)*limit;

        const posts = await Post.find({author: user_id,isDeleted: false})
                            .populate("author","name")
                            .select("title category likes image views author createdAt")
                            .sort({createdAt:-1})
                            .skip(skip)
                            .limit(limit);

       const totalPosts = await Post.countDocuments({author: user_id, isDeleted: false});
       if(totalPosts===0){
        return res.status(200).json({
            success:true,
            statusCode:200,
            message:"No Posts Found",
            posts: [],
            totalPosts:0,
            currentPage: page,
            totalPage:0
        })
       } else{
        return res.status(200).json({
        success:true,
        statusCode:200,
        posts,
        totalPosts,
        currentPage: page,
        totalPages: Math.ceil(totalPosts/limit)
       })
       }                        
    }catch(err){
        if(err instanceof ApiError) throw err
        throw new InternalServerError("Could not Find User Posts");
    }

};

const restoreDeletedPost = async(req,res)=>{
    // Get the post id from the params
    // Get the user id from middleware
    // Validate if post id exists or not
    // Find Post Based on Post ID
    // Validate if Posts exists 
    // Also Validate if Post is set to deleted true
    // Validate if the user id is same as author (Authorizartion)
    // set isdeleted to false
    // save the database
    // send success reponse and poost
    const {id}=req.params;
    const userId = req.user.id;
    try{
        if(!id){
            throw new BadRequestError("Post ID is required")
        }
        const post = await Post.findById(id);
        if(!post || !post.isDeleted){
            throw new NotFoundError("Post not Found")
        }


        if(post.author.toString()!=userId){
            throw new UnauthorizedError("Not allowed to access this post")
        }


        post.isDeleted = false

        await post.save()

        return res.status(200).json({
            success:true,
            statusCode:200,
            post
        })
    
    }catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Could not retrieve post")
    }
};


const incrementViews = async(req,res) =>{
    const {id} = req.params;
    try{
        if(!id){
            throw new BadRequestError("Post ID is required")
        }
     const post=  await Post.findOneAndUpdate(
             {_id:id,isDeleted:false},
             {$inc: {views:1}}, // This leads to atomic increment
             {new:true} // This returns the updated document
        );
    
    if(!post){
        throw new NotFoundError("Post not Found")
    }

    return res.status(200).json({
        success:true,
        statusCode:200,
        views:post.views
    })
    } catch(err){
        if(err instanceof ApiError) throw err;
        throw new InternalServerError("Could not update view");
    }
};


export {createPost,getAllPost,getPost,updatePost,deletePost,likePost,userPosts,restoreDeletedPost,incrementViews};
