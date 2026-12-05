// defaul parameter

function calculateAre(width, height = width){
    return width*height;
}
console.log(calculateAre(5,25));