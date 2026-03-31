class Person{
    constructor(name, age){
        this.name = name;
        this.age = age;
   }

   sayMyName(){
         return `My name is ${this.name} and I'm ${this.age} years old.`;
   }
}

module.exports = {
   Person
}
