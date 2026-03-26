
let items1 = parseInt(prompt("enter your 1st value"))
let items2 = parseInt(prompt("enter your 2st value"))
let items3 = parseInt(prompt("enter your 3st value"))
let items4 = parseInt(prompt("enter your 4st value"))
let items5 = parseInt(prompt("enter your 5st value"))

let total = items1 + items2 + items3 + items4 + items5;
let discount;

if(total >= 10000){
    discount = total * 0.10
}else if(total >=5000){
    discount = total * 0.5
}else{
    discount = 0
}
let finalamount = total - discount;

document.writeln("total amount " + total + '<br>')
document.writeln("discount amount   " + discount + '<br>')
document.writeln("final amount  " + finalamount + '<br>') 