let passwordBox = document.querySelector(".password-box")
const copybtn = document.querySelector(".copy")
const UppCase = document.querySelector(".UppCase")
const LowerCase = document.querySelector(".LowerCase")
const Numbers = document.querySelector(".Number")
const syblems = document.querySelector(".syblems")
const getpasswordbtn = document.querySelector(".getpassword")

getpasswordbtn.addEventListener("click", () => {
      Getpassword(12)
})
function Getpassword(length){

    let char = "";
    let password = "";
   
     if(UppCase.checked){
        char += "ABCDEFGHIJKLMNOPQRSTVUWXYZ"
    }
    if(LowerCase.checked){
        char += "abcdefghijklmnopqrstvuwxyz"
    }
    if(Numbers.checked){
        char += "1234567890"
    }
    if(syblems.checked){
        char += "!@#$%^&*()_-"
    }
    if(char === ""){
        alert("Seclcet The ChekBox")
        return
    }

    for(let i = 0; i < length; i++){
        let index = Math.floor(Math.random() * char.length)
        password += char[index]
    }
    passwordBox.innerText = password;

    copybtn.addEventListener("click", () => {
        navigator.clipboard.writeText(passwordBox.innerText)
        
    })
}