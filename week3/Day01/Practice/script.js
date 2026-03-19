$(document).ready(function(){
    $("#pbtn").click(function(){
        $("p").toggle(1000,function(){
            console.log("Paragraph is hidden")
        })
    })


    $("#btn").click(function(){
        $("h1").fadeToggle(4000);
    })

    $("#slidebtn").click(function(){
        $("ul").slideToggle(3000);  
    })

    $('#animbtn').click(function(){
        $("#anim").animate({
            left:'250px',
            height:'+=300px',
        });
    });
    
})