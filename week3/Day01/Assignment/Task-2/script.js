    $(document).ready(function(){
        $("#submitbtn").click(function(e){
            e.preventDefault(); // This prevents the direct form submission
            // $("#erroremail, #errorpassword").text="";
            // This is used in Vanilla Javascript but not here;
            $("#erroremail, #errorpassword").text("");
            let email=$("#email").val();
            let password=$("#password").val();
            email=email.trim();
            password=password.trim();
            let flag=true;
            if(email===""){     
                $("#erroremail").text("Email can't be empty");
                flag=false;
            }else{
                // Here we will create a simple email regex pattern and try matching the incoming email with it.
                const emailpattern=/^[a-z0-9._%]{3,8}@[a-zA-Z0-9]{3,8}\.[a-zA-Z]{2,5}$/;
                //One important learning here do not enter the pattern in quotations be it single or double or anything.
                if(emailpattern.test(email)){
                
                }else{
                $("#erroremail").text("Email entered does not match the standard pattern");
                flag=false;
                }
            }

            if(password===""){
                $('#errorpassword').text('Password cannot be empty');
                flag=false;
            } else{
                // Here we will create a simple password regex pattern and try matching the incoming email with it.
                const passwordpattern=/^[a-zA-Z0-9._%@!#-]{8,}$/
                if(passwordpattern.test(password)){
                   
                }else{
                  $("#errorpassword").text("Password entered does not match the standard pattern");
                 flag=false;  
                }
            }
            if(flag){
                alert("Form Submitted Successfully");
            }
        });
    });