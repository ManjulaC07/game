const images = ["user_sword","user_shield","user_magic","user_happy",
                "comp_sword","comp_shield","comp_magic","comp_happy"];
images.forEach(img => {
  const preload = new Image();
  preload.src = `pics/${img}.jpeg`;
});

let userHP = 100;
let compHP = 100;

function playGame(userChoice){
  userChoice = userChoice.toLowerCase();
  const choices = ["sword","shield","magic"];
  const compChoice = choices[Math.floor(Math.random()*choices.length)];

  const userImg = document.getElementById("userImg");
  const compImg = document.getElementById("compImg");
  const userBar = document.getElementById("userHealth");
  const compBar = document.getElementById("compHealth");

  // ✅ update images immediately
  userImg.src = `pics/user_${userChoice}.jpeg?${new Date().getTime()}`;
  compImg.src = `pics/comp_${compChoice}.jpeg?${new Date().getTime()}`;

  // HP logic
  if(userChoice !== compChoice){
    if(
      (userChoice==="sword" && compChoice==="magic")||
      (userChoice==="magic" && compChoice==="shield")||
      (userChoice==="shield" && compChoice==="sword")
    ){
      compHP -= 20;
      compHP = Math.max(compHP, 0);
      compBar.style.width = compHP + "%";
    } else {
      userHP -= 20;
      userHP = Math.max(userHP, 0);
      userBar.style.width = userHP + "%";
    }
  }

  // Winner popup
  setTimeout(()=>{
    if(userHP === 0) showPopup("COMPUTER WON!");
    else if(compHP === 0) showPopup("YOU WON!");
  }, 200); // shorter timeout for smoother popup
}

function showPopup(message){
  document.getElementById("popupText").innerText = message;
  document.getElementById("popup").classList.add("show");
}

function closePopup(){
  document.getElementById("popup").classList.remove("show");
  resetGame();
}

function resetGame(){
  userHP = 100;
  compHP = 100;
  document.getElementById("userHealth").style.width = "100%";
  document.getElementById("compHealth").style.width = "100%";
  document.getElementById("userImg").src = "pics/user_happy.jpeg";
  document.getElementById("compImg").src = "pics/comp_happy.jpeg";
}
