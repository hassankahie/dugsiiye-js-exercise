// async


function registration(){
    return new Promise ((resolve, reject)=>{
        setTimeout(()=>{
            const registor = true;
            if(registor){
                resolve({id: 1, name: "Hassan kahie"});
            }else{
                reject("Failed registor!");
            }
        }, 1000)
    })
};



async function displayUserData(){
    try{
    const user = await registration();
    console.log(user);
    }catch(err){
        console.log(err);
    }
}

displayUserData();