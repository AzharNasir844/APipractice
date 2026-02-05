//API URL
const url="https://catfact.ninja/facts";
let html=document.getElementById("output");
let html2=document.getElementById("output2");
let btn=document.getElementById("btn");

let fact=async()=>{
let response= await fetch(url);
console.log(response);
let data=await response.json();
console.log(data.data[4].fact);
html.innerHTML=data.data[4].fact;
html2.innerHTML=data.data[5].fact;
};
// console.log(fact());
btn.addEventListener("click",fact);