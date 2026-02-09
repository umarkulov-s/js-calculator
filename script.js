
// console.log(a.charAt(a.length -1));

// console.log(a.charCodeAt(7));

// console.log(a.codePointAt(0));

// console.log(a.concat("He"));

// console.log(a.at(8));

// console.log(a[1]);

// console.log(a.slice(-1));

// console.log(a.repeat(15));

// console.log(a.repeat(/world/g, "name"));

// console.log();

// console.log(a.charAt(a.length -1));

// console.log(a.charCodeAt(7));

// console.log(a.codePointAt(0));

// console.log(a.concat("He"));

// console.log(a.at(8));

// console.log(a[1]);

// console.log(a.slice(-1));

// console.log(a.repeat(15));

// console.log(a.repeat(/world/g, "name"));

// console.log();

// var a = "Hello world i wanna to see you now"
// console.log(a.split(" "));


var a = prompt("ismingizni kiriting").trim();
if (a == "") {
    alert("ism kiritilmadi!");
}

 if(a.length <3 ) {
    alert("ism juda qisqa")
    
}

var text = prompt("Nima uchun aynan shu universitetni tanladingiz?").trim();


// if (text.length < 20 ) {
//     alert("Maqsadingizni ko'proq sozlar bilan tushintiring")
// }

var last = prompt("Soz kiriting").trim();
let part = text.replaceAll(last , "alicode").trim();
console.log(part.toLowerCase());



