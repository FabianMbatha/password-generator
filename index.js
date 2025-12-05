// let genBtn = document.getElementById("cta")
// let firstResult = document.getElementById("pass1")
// let secondResult = document.getElementById("pass2")
function genPassword() {
    const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];
    
    let genedPass = ""
    for (let i = 0; n = characters.length; i++){
        genedPass += Math.floor(Math.random() * characters.length)
        return genedPass
    }
}  

console.log(genPassword())