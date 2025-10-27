// let a=50;
// a = 50/5
// console.log(a)


let b = document.getElementById("button");
b.addEventListener("click",(e)=>{
    e.preventDefault();
    console.log(document.getElementById("name").value);
})


console.log(b)