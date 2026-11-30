let car = {
    make: "Toyota",
    model: "Land Cruiser",
    year: 2026,
    start: function(){
        console.log("---- start engine -----");
        console.log("The car hast started " + this.model);
    }
    
};
car.start();