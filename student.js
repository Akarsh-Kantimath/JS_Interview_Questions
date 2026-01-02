import Person from "./person.js"

class Student extends Person {
    constructor(name, age, grade){
        super(name, age);
        this.grade = grade;
    }
    getStudentDetails(){
        console.log(super.getNameAndAge());
        console.log( `Grade : ${this.grade}`);
    }
}
export default Student;