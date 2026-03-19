import express from 'express';
import {createPost,getAllPost,getPost,updatePost,deletePost,likePost,userPosts,restoreDeletedPost,incrementViews} from '../controllers/post.controller.js'
import {isLoggedIn} from '../middleware/auth.middleware.js'

const router = express.Router();

router.post('/create-post',isLoggedIn,createPost);
router.get('/get-all-post',getAllPost);
router.get('/get/:id',getPost);
router.patch('/update-post/:id',isLoggedIn,updatePost);
router.patch('/delete-post/:id',isLoggedIn,deletePost);

// Features
router.post('/posts/:id/like',isLoggedIn,likePost);
router.get('/user-posts',isLoggedIn,userPosts);
router.patch('/restore-post/:id',isLoggedIn,restoreDeletedPost);
router.patch('/posts/:id/view/',incrementViews);


export default router;