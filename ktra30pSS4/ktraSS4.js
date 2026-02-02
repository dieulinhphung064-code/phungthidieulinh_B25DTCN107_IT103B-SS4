//CÂU 1:
let number;
number = +prompt("Nhập một số nguyên");

if(number % 2 === 0) {
    console.log(`Số ${number} là số chẵn`);
}else {
    console.log(`Số ${number} là số lẻ`);
}

if (number > 0){
    console.log(`${number} là số dương`)
}else if( number === 0) {
    console.log(`${number} bằng 0`);
}else{
    console.log(`${number} là số âm`)
}

if(number > 0){
    for(let i = 1; i <= number; i++){
        console.log(i);
    }
}else{
    console.log("Giá trị n không hợp lệ để tạo dãy số")
}


//CÂU 2:
for (let i = 1; i <= 50; i++) {
    if (i % 3 === 0 && i % 5 === 0 ) {
        console.log("FizzBuzz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else {
        console.log(i);
    }
}

let count=0;
for (let i = 1; i<= 50; i++){
    if(i % 3 === 0 && i % 5 !== 0){
        count++;
        count += i;
    }
}
console.log(`Tổng của tất cả các số đã in ra chữ "Fizz":${count} `);


