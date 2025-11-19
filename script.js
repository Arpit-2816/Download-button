let btn=document.querySelector("button")
let h2=document.querySelector("h2")
let grow=0
let growth=document.querySelector(".growth")



btn.addEventListener("click",function(){
  
  btn.style.pointerEvents="none"
 
 let num=50+Math.floor(Math.random()*50)


 let interval= setInterval(function(){
    grow++
      h2.textContent=grow +"%"
      growth.style.width=grow+"%"
   },num)
   
  setTimeout(function(){
    clearInterval(interval) 
     
     btn.textContent="Downloaded"
   
     btn.style.opacity="0.4"

         },num*100) 

   
    
})