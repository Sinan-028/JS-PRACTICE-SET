let count = 0;
function increase(){
    count ++;
    document.getElementById("count").innerText = count;
}

function toggleText(){
    document.getElementById("hiddenText").classList.toggle("hidden");
}

function enableSubmit(){
    document.getElementById("submitBtn").disabled = false;
}

function validateInput(){
    const username = document.getElementById("username").value;

    if(!username){
        document.getElementById("error").innerText = "username is required";
    }else{
        document.getElementById("error").innerText = "";
        alert("Submitted successfully")
    }
}

function togglePassword(){
    if(password.type === "password"){
        password.type = "text";
    }else{
        password.type = "password";
    }
}

let liked = false;

function toggleLike(){
    const btn = document.getElementById("likeBtn");

    liked = !liked
    if(liked){
        btn.innerText = "❤️ Liked";
        liked = true;
    }else{
         btn.innerText = "🤍 Like";
        liked = false;
    }
}

function addItem() {
  const li = document.createElement("li");
  li.innerText = "New Item";
  document.getElementById("list").appendChild(li);
}


let otpSent = false;
function sendOTP(){
    if(otpSent){
        alert("OTP already sent");
        return;
    }
    otpSent = true;
    alert("OTP sent successfully")
}

function checkScore(){
    const score = document.getElementById("score").value;
    const box = document.getElementById("resultBox");

    if(score>=50){
       box.innerText = "PASS";
       box.style.background = "green";
    }
    else{
        box.innerText = "FAIL";
        box.style.background = "pink";
    }

}