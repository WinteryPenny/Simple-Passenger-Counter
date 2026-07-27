let count =0
let countEl = document.getElementById("count-el")
function increment () {
    count += 1
    countEl.innerText = count
 }

let saveEl = document.getElementById("save-el")



 function save(){
    let countStr = count + " - "
    saveEl.textContent +=  countStr
    count = 0
    countEl.innerText = 0
 }

 function reset (){
   count = 0
   countEl.innerText = 0
   saveEl.textContent = " "
 }






