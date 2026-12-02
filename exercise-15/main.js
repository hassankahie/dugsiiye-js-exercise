const people = {
  name: "hassan",
  age: 25,
  city: "laascaanood",
};

for (let key in people) {
  console.log("----  property and value of the object -----");
  console.log(key + ": " + people[key]);
}
