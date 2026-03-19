 let array_2d=[
        [1,2,3],
        [4,5,6],
        [7,8,0]
        ];
let empty_row=2;
let empty_col=2;
let clicks=0;
$(document).ready(function(){
    // console.log("Linked");
 

    $("#shuffle-btn").click(function(){
         // First of all we should create the shuffle logic
        //  let parent=$("#puzzlegrid");
        // Now we can access their children through .children() function
        // let children=parent.children()
        // console.log(children);
        // Now this would give us all the children divs with number 1 to 8 and that blank tile as well
        // To do that we can use random function and use it in sort
        let arr=[1,2,3,4,5,6,7,8,0];
        arr.sort(()=> Math.random() -0.5);
        let temp_var=0;
        for(let i=0;i<3;i++){
            for(let j=0;j<3;j++){
                array_2d[i][j]=arr[temp_var];
                if(arr[temp_var]===0){
                    empty_row=i;
                    empty_col=j;
                }
                temp_var++;
            }
        } 
        // console.log("Reached till here no error in logic") 
        renderboard();
        // console.log("Shuffled"); 
                 
    })

    $("#puzzlegrid .block").click(function(){
        // console.log("Clicked")
        // console.log(this);
        let index=$(this).index();
        let row=Math.floor(index/3);
        let col=index%3;

        const row_dirs=[-1,0,1,0];
        const col_dirs=[0,1,0,-1];

        for(let i=0;i<4;i++){
            const newrow=row+row_dirs[i];
            const newcol=col+col_dirs[i];
            // Check for the newly generate row and col if they are even valid
            if(newrow<0 || newrow>2 || newcol<0 || newcol>2){
                // This cant be possible, Move to the next combination
                continue;
            }
            if(newrow===empty_row && newcol===empty_col){
                // This means the move is possible so do that;
                // Here we update the empty tile with the clicked move if possible
                // array_2d[empty_row][empty_col]=array_2d[newrow][newcol]; This leads to a bug that the tile color also changes.
                array_2d[newrow][newcol]=array_2d[row][col];
                // Time to update the original content;
                array_2d[row][col]=0;

                empty_row=row;
                empty_col=col;
                clicks++;
                $("#counter").text(clicks);
                renderboard();
                break;
            }
        }
    })
   
     function renderboard(){
        let block_array=$("#puzzlegrid .block");
        let index=0;
        // let zeroes=0;
        for(let i=0;i<3;i++){
            for(let j=0;j<3;j++){
                if(array_2d[i][j]==0){
                    // zeroes++;
                    // This is to assign it an empty class and empty its text content
                    block_array.eq(index).text("").addClass("empty");
                } else{
                    block_array.eq(index).text(array_2d[i][j]).removeClass("empty");
                }
    
                index++;
            }
            // console.log(zeroes)
        }
     }
         
})