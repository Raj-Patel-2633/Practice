import express from 'express'
import { isLoggedIn } from '../middleware/auth.middleware.js';
import { createComment,getAllComments,getAllReplies,deleteComment} from '../controllers/comment.controller.js';

const router = express.Router();

router.post('/comments/:postId',isLoggedIn,createComment);
router.get('/getAllComments/:postId',isLoggedIn,getAllComments);
router.get('/comments/:commentId/replies',isLoggedIn,getAllReplies);
router.patch('/deleteComment/:commentId',isLoggedIn,deleteComment);


export default router;


/*


*/