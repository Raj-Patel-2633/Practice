import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema({
    post:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Post",
        required:true,
        index:true
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index:true
    },
    content:{
        type:String,
        required:true,
        trim:true,
        minlength:3,
        maxlength:500
    },
    parentComment:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Comment",
        default:null,
        index:true
    },
    isDeleted:{
        type:Boolean,
        default:false
    },
    likes:[
        {
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:0
         }
    ],
    replyCount:{
        type:Number,
        default:0
    }
},{
    timestamps:true
})

commentSchema.index({post:1,isDeleted:false})

commentSchema.index({createdAt:-1})


const Comment = mongoose.model("Comment",commentSchema);

export default Comment;