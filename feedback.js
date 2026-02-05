  const inputs = document.querySelectorAll(".input");

function focusFunc() {
  let parent = this.parentNode;
  parent.classList.add("focus");
}

function blurFunc() {
  let parent = this.parentNode;
  if (this.value == "") {
    parent.classList.remove("focus");
  }
}

inputs.forEach((input) => {
  input.addEventListener("focus", focusFunc);
  input.addEventListener("blur", blurFunc);
});

document.forms[0].onsubmit = function(){
    if(this.checkValidity()){
        if(confirm("Are you sure to submit this order?") == 1){
            alert("Your feedback is crucial in helping us improve our webpage design. Thank you for your time and input!")
            
            window.location.href = "main.html";
            return false;
        }
    } else{
        return false;
    }
}

