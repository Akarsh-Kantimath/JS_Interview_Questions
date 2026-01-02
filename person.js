class Person {
    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    getNameAndAge(){
        return `name : ${this.name} , age :  ${this.age}`;
    }
}
export default Person;
