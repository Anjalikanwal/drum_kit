var n= document.querySelectorAll(".drum").length;
for(var i= 0; i<n; i++){
  document.querySelectorAll(".drum")[i].addEventListener("click", function(){
    var buttoninnerHtml=this.innerHTML;
    buttonAnimation(buttoninnerHtml);

    switch(buttoninnerHtml){
        case "w":
            var audio= new Audio("sounds/tom-1.mp3");
            audio.play();
            break;
        case "a":
            var audio2= new Audio("sounds/tom-2.mp3");
            audio2.play();
            break;
        case "s":
            var audio3= new Audio("sounds/tom-3.mp3");
            audio3.play();
            break;
        case "d":
            var audio4= new Audio("sounds/tom-4.mp3");
            audio4.play();
            break;
        case "j":
            var audio4= new Audio("sounds/kick-bass.mp3");
            audio4.play();
            break;
        case "k":
            var audio4= new Audio("sounds/snare.mp3");
            audio4.play();
            break;
        case "l":
            var audio4= new Audio("sounds/crash.mp3");
            audio4.play();
            break;
        default: console.log(buttoninnerHtml);

    }
  
});

  
}
function buttonAnimation(currentkey){
    activeButton=document.querySelector("."+currentkey);
    activeButton.classList.add("pressed");
    setTimeout(function(){
        activeButton.classList.remove("pressed");
    },100);
    
}




