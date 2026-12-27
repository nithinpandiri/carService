const btn=document.getElementById("login_btn");
const phoneError=document.getElementById("phoneError");
const passError=document.getElementById("passError");
const msg=document.getElementById("msg");


btn.addEventListener("click",function(){
    const phone=document.getElementById("phone").value;
    const pass=document.getElementById("pass").value;

    phoneError.textContent="";
    passError.textContent="";
    msg.textContent="";
    if(phone==="" || pass==="")
    {
        msg.textContent="Enter phone and password";
        msg.style.color="red";
        return;
    }

    const saved=localStorage.getItem(phone);
    if(saved===null)
    {
        phoneError.textContent="User Not found";
        
        return;
    }

    const user=JSON.parse(saved);

    if(user.password!==pass)
    {
        passError.textContent="Wrong Password";
        return;
    }

    sessionStorage.setItem("loggedIn",saved);

    msg.textContent="Welcome," + user.name;
    msg.style.color="green";

setTimeout(() => {
  window.location.href = "dashboard.html";
}, 1000);


});