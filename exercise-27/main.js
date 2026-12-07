// promise

function registration(){
    return new Promise ((resolve, reject)=>{
        setTimeout(()=>{
            const registor = true;
            if(registor){
                resolve({id: 1, name: "Hassan kahie"});
            }else{
                reject("Failed registor!");
            }
        }, 2000)
    })
};

registration()
    .then((result)=> console.log("Registrated User!", result ))
    .catch((err)=> console.log(err))

