
const increase=document.getElementById("ibt");
const decrease=document.getElementById("dbt");
const reset=document.getElementById("rbt");
const counter=document.getElementById("countlabel");
let count=0;

increase.onclick=function(){
count++;
counter.textContent=count;

}

decrease.onclick=function(){
    count--;
    counter.textContent=count;
}


reset.onclick=function(){
    count=0;
    counter.textContent=count;
}