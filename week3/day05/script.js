// const {json} = require("express");

$(document).ready(function(){
    $("#get").click(function(){
        $.ajax({
            url:"http://localhost:3000/read",
            method:"GET",
            async:true,
            success:function(result){
                $("#div1").text(JSON.stringify(result));
                // console.  ("here") ;
                console.log(result) ;
            },
            error:function(){
                alert("An error occured");
            }
        })
    })

    $("#post").click(function(){
         $.ajax({
            url:"http://localhost:3000/create",
            method:"POST",
            contentType:"application/json",
            data:JSON.stringify({"name":"Smit","id":"2"}),
            success:function(result){
                $("#div1").text("Posted Succesfully");
                 //         // console.log("here") ;
                //         console.log(result) ;
            },
            error:function(){
                alert("Error occured in POST");
            }
        });
    })
    
    $("#put").click(function(){
        $.ajax({
            url:"http://localhost:3000/put/2",
            method:"PUT",
            contentType:"application/json",
            async:true,
            data:JSON.stringify({
                "name":"Vivek",
                // "id":"2",
            }),
            success:function(result){
                // console.log(result);
                // console.log("PUT has been completed");
                $("#div1").text("PUT has been completed");
            },
            error:function(result){
            //  alert("Some error occured in PUT");
            $("#div1").text(result);
            // console.log(result)
            }
        });
    })
    
    $("#delete").click(function(){
        $.ajax({
            url:"http://localhost:3000/delete/1",
            method:"DELETE",
            contentType:"application/json",
            async:true,
            success:function(res){
                $("#div1").text("DELETE has been completed");
            },
            error:function(res){
                alert("Some error has occured in delete");
            }
        })
    })

    }) 
