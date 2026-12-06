// Blocking - synchronous

function delayBlocking(){
    alert("hello hassan!");
}

delayBlocking();
console.log("I am developer");



// Non-Blocking Asynchronous

function delayNonBlocking(){
    setTimeout(()=>{
        console.log("Hello Hassan!");
    }, 3000);
}

delayNonBlocking();
console.log("I am learning javascript");