function validate(){
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var passwd = document.getElementById("passwd").value;
    var result = document.getElementById("result");

    result.setAttribute("class", "result")

    if(user=="" && email=="" && password==""
        && passwd==""
    ){
        result.innerHTML= "Enter Data Plz";
        return false;
    }else if(user.length <5 || user.length > 15){
      result.innerHTML= "Enter 5-15 Character here";
        return false;
    }else if(email.indexOf('@',3)==-1 || email.indexOf('.com')==-1){
        result.innerHTML="Enter correct Email Plz"
        return false;
    }else if (password.length<8){
        result.innerHTML="enter at least 8 characters here";
        return false;
    } else if(passwd!=password){
        result.innerHTML="Password Should be matched";
        return false;
    }




}