function validfirstname(){
   let firstname=document.getElementById("fname").value
   if(firstname==""){
    // document.getElementById("ferr").innerHTML="first  name is required"
    // document.getElementById("ferr").style.color="red"
    displaymsg("first name is requred","ferr","red")

   }
   else if(firstname.length<3){
    //  document.getElementById("ferr").innerHTML="first  name must be greater then 2 charter"
    // document.getElementById("ferr").style.color="red"
    displaymsg("first  name must be greater then 2 charter","ferr","red")
    return false
   }
   else if(!firstname.match(/^([a-z A-Z])+$/)){
    displaymsg("first name only accepts alphabet","ferr","red")
   }
  else {
    // document.getElementById("ferr").innerHTML="valid first name"
    // document.getElementById("ferr").style.color="green"
    displaymsg("valid first name","ferr","green")
  } 
}
function validlastname(){
    let lastname=document.getElementById("lname").value
    if(lastname==""){
        // document.getElementById("lerr").innerHTML="last name is requared"
        // document.getElementById("lerr").style.color="red"
       displaymsg("last name is requred","lerr","red")  
    }
    else if(lastname.length<3){
    //       document.getElementById("lerr").innerHTML="last  name must be greater then 3 charter"
    // document.getElementById("lerr").style.color="red"
    displaymsg("last  name must be greater then 2 charter","lerr","red")
    return false
    }
    else if(!lastname.match(/^([a-z A-Z])+$/)){
    displaymsg("last name only accepts alphabet","lerr","red")
   }
    else{
        // document.getElementById("lerr").innerHTML="valid last name"
        // document.getElementById("lerr").style.color="darkblue"
         displaymsg("valid last name","lerr","green")
    }
}
function validemail(){
  let email=document.getElementById("email").value
   if(email==""){
        // document.getElementById("emailerr").innerHTML="email is requared"
        // document.getElementById("emailerr").style.color="red"
         displaymsg("email is requred","emailerr","red")  
    }
    // else if(email.length<10){
    //       document.getElementById("emailerr").innerHTML="email must be greater then 10 charter"
    // document.getElementById("emailerr").style.color="red"
    // return false

    // }
    else if(!email.match(/^([a-z0-9])[a-z0-9\-\_\.]+\@+(([a-z])+\.)+([a-z])+$/)){
      displaymsg("invalid email","emailerr","red")
    }
    else{
        // document.getElementById("emailerr").innerHTML="valid email"
        // document.getElementById("emailerr").style.color="green"
         displaymsg("valid email","emailerr","green")
    }
}




function validpassword(){

  let password=document.getElementById("pass").value
  if(password==""){
      displaymsg("password is requred","passworderr","red")  
  }
else if(!password.match(/^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[@$%&#*!]).{8,50}/)){

displaymsg("password must contain number,uppercase,lower case,and must be greater then 8 charcter","passworderr","red")
}

else{
  displaymsg("valid password","passworderr","green")
}


}


function displaymsg(msg,id,color){
 document.getElementById(id).innerHTML=msg
        document.getElementById(id).style.color=color
}









// REGULAR EXPRESSION
// "//"-> regular expression pattern must be written between these symbol

// "^"->it check the pattern from start 
// "$"->it check the pattern from last
//  "[a-z]"->it accept only lower case letter from a to z
// "[A-Z]"->it accept only uppercase letter from A TO Z
// "[a-zA-Z"->it accepts both lower and uppercase letter
// "[0-9]"->it accept only numeric value

// for special character use '\' eg: space (\s),(\@),(\-),etc

// ?= ->it means position of a string doesn't matter

// . ->matches single chaeacter
//  * ->matches precedence character

// {minimum,maximum}
// EXAMPLE {8,50}