// data json
// fetching 

async function  fetchData (){
    console.log("Start fetch data");
    const response = await fetch('data.json');

    const data = await response.json();
    console.log(data);
}
fetchData();
console.log("conmplete data.json reading!")