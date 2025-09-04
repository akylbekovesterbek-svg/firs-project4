//for
// for in
// for of 
// while
// do while  
// let user ={name: "Esterbek" , age:17}

// for( let key in user) {
//     console.log(user[key]);
    
// }

// let result = [1,3,2,4,65,43,23,12,32,11,45]

// for(let value of result){
//     if(value == 43) continue;

//    console.log(value); 
// }

// let i = 5;
// while(i < 3){
//     console.log("Hello " , i);
//     i++;
// }


// let y = 5;

// do {
//     console.log("Kalyi", y );
//     y++;
// }while(y < 3)

// let count  = 0;

// do {
//        count++;
//     console.log("hello", count );
  
//  }while(count < 4)
// ertfyguhijokpoiuytrewasrdtfyugiopiuytrtyuiopiuytrasdfghjkl;'poiuytdfcv

// let box = document.querySelector(".box")

// for(let i = 0; i < 3; i++ ) {
//     for(let j = 0; j <4; j++){
//         console.log(`${i+j}`);
//         box.innerHTML += `*`
//     }
//     box.innerHTML += "<hr>"
// }


let a = prompt("1-can")
let b = prompt("2-san")
let box1 = document.querySelector(".box")
for(let i = 1; i <= a; i++){
    for(let j = 1; j <= b; j++){
        console.log(`${i}*${j}=${i*j}`);
      box1.innerHTML  +=`${i}*${j}=${i*j} <br>` 
    }
    box1.innerHTML += "<hr>"
    
}  