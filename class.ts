class PersonClass {
  name: string;
  private age: number;
  protected status: string;
  constructor(name: string, age: number,status:string) {
    this.name = name;
    this.age = age;
    this.status=status
  }
  getAge() {
    return this.age;
  }
}

class Male extends PersonClass{
  
    constructor(name: string, age: number,status:string){
        super(name,age,status);
        this.status=status
      
    }
}

let person = new PersonClass("hamza", 27,"Nikkahfied");
console.log(person.name);
console.log(person.getAge());
