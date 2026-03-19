const like_btn=document.getElementById("like");
const dis_like_btn=document.getElementById("dislike");
let like_count_place=document.getElementById("like_count");
let dislike_count_place=document.getElementById("dislike_count");
let likes=0;
let dislikes=0; 

like_btn.addEventListener('click',()=>{
    // console.log("Clicked");
    likes++;
    like_count_place.innerText=`Likes: ${likes}`;
    if(dislikes>0){
        dislikes--;
    }
    dislike_count_place.innerText=`DisLikes: ${dislikes}`;
})

dis_like_btn.addEventListener('click',()=>{
    dislikes++;
    dislike_count_place.innerText=`DisLikes: ${dislikes}`
    if(likes>0){
        likes--;
    }
    like_count_place.innerText=`Likes: ${likes}`;
})