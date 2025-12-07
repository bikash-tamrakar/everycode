const img_arr=["a.jpg","b.jpg","c.jpg","d.jpg","e.jpg"]
const arr_len=img_arr.length
let i=0;

let myset=setInterval(slider,3000)
function slider(){
    i++
    i=i%arr_len
    document.getElementById("images").src=`images/${img_arr[i]}`

}    
function right(){
     i++
    i=i%arr_len
    document.getElementById("images").src=`images/${img_arr[i]}`
}
function left(){
    i--
if(i<0){
    i=arr_len-1
}

     document.getElementById("images").src=`images/${img_arr[i]}`
}
function stops(){
    clearInterval(myset)

}
function starts(){
  myset=setInterval(slider,3000)
  
}