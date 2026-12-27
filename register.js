const btn=document.getElementById("registerBtn");

btn.addEventListener("click",function(){
    const phone=document.getElementById("phone").value;
    const name=document.getElementById("name").value.trim();
    const staffcode=document.getElementById("code").value;
    const pass=document.getElementById("pass").value.trim();
    const msg=document.getElementById("msg");

    const nameError=document.getElementById("nameError");
    const codeError=document.getElementById("codeError");
    const phoneError=document.getElementById("phoneError");
    const passError=document.getElementById("passError");


    let valid=true;
    if(staffcode !== "SERVICE2026")
    {
        document.getElementById("codeError").textContent="Please enter valid code";
        valid=false;
    }
    else
    {
        codeError.textContent="";
    }

    if(name==="")
    {
       nameError.textContent="please enter your name";
       valid =false;
    }
    else
    {
        nameError.textContent="";
    }

    if(phone.length!==10 || isNaN(phone))
    {
        phoneError.textContent="Please enter valid phone number";
        valid =false;
    }
    else
    {
        phoneError.textContent="";
    }

    if(pass.length<8)
    {
        passError.textContent="Your password is too short";
        valid=false;
    }
    else
    {
        passError.textContent="";
    }
    if(valid)
    {
        if(localStorage.getItem(phone)===null)
        {
            const user={name: name,phone: phone,password: pass, role: "staff"}
            localStorage.setItem(phone,JSON.stringify(user));

            msg.textContent="Registration Successfull..";
            msg.style.color="green";

            setTimeout(function(){
                window.location.href="login.html";
            },1000);
        }
        else
        {
            phoneError.textContent="User Already Exists";
            msg.textContent="";

            
        }
    }
});

