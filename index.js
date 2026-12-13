const subscribe=document.getElementById("mycheckbox");
const subres=document.getElementById("subres");
const visa=document.getElementById("visabt");
const mastercard=document.getElementById("masterbt");
const paypal=document.getElementById("paypalbt");
const payment=document.getElementById("payres");
const mysubmit=document.getElementById("mysubmit");





mysubmit.onclick=function(){
  if (subscribe.checked){
    subres.textContent="you are subscribed";
  }
  else{
    subres.textContent="you are not subscribed";
  }
  if(visa.checked){
    payment.textContent="You are selected Visa";
  }
  else if(mastercard.checked){
    payment.textContent="You are selected Master Card";
  }
  else if(paypal.checked){
    payment.textContent="You are selected Paypal";

  }
  else{
    payment.textContent="You Must select a Payment type";
  }
}