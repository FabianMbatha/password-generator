let genBtn = document.getElementById("cta")
let firstResult = document.getElementById("pass1")
let secondResult = document.getElementById("pass2")
let idx
const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];
function genPasswords() {
    function genPassword1() {
    let genedPass = ""
    for (let i = 0; i < 15; i++){
        idx = Math.floor(Math.random() * characters.length)
        genedPass += characters[idx]
    }
    return genedPass
    }

    function genPassword2() {
        let genedPass = ""        
        for (let i = 0; i < 15; i++){ 
            idx = Math.floor(Math.random() * characters.length)
            genedPass += characters[idx]
        }
        return genedPass
    }

    let genCapture1 = genPassword1()
    let genCapture2 = genPassword2()

    return [genCapture1, genCapture2]

}

genBtn.addEventListener("click", function(){
    genPasswords()
    const passwords = genPasswords()
    firstResult.textContent = passwords[0]
    secondResult.textContent = passwords[1]
})