//Inferred in Typescript

//In typescript inferred mean typescript can figure out its type without you explicitly writing it.

//Example 

let a=32; // TS inferred a type as number without your writing.



//What is Types?

//In TS type is a way to define custom type alias like you are naming a contract.

type UserId = string;
type Age = number;

let id: UserId = "abc123";
let age: Age = 25;



// Union Types (👉 Ensures task can only be one of the allowed strings.)

type Status = "pending" | "in-progress" | "done";

let task: Status = "pending";  // ✅
task = "done";                 // ✅
//task = "cancelled";            // ❌ Error



//Intersection Types (👉 Staff must satisfy both Person and Employee.)

type Person = { name: string };
type Employee = { id: number };

type Staff = Person & Employee;

let staff: Staff = { name: "Ali", id: 1 };




// Interface

//An interface in typescript describe the shape of the object

//“Any object of this type must have these properties and methods.”

//❌  Unlike type, interface is mostly used for objects and classes.

interface User {
  id: string;
  name: string;
  isAdmin: boolean;
}

const user: User = {
  id: "1",
  name: "Hamza",
  isAdmin: true,
};


//Optional & Readonly properties

interface Product {
  id: string;
  name: string;
  price?: number;      // optional
  readonly sku: string; // cannot be changed
}

const p: Product = { id: "p1", name: "Shirt", sku: "SKU123" };
p.price = 100;
// p.sku = "SKU999"; ❌ Error: cannot assign to readonly



// Extending interfaces
interface Personn {
  name: string;
}

interface Employe extends Person {
  id: number;
}

const emp: Employe = {
  name: "Ali",
  id: 123,
};


// Merging interfaces(If you declare the same interface name twice, TypeScript merges them.)
interface Car {
  brand: string;
}

interface Car {
  model: string;
}

const myCar: Car = { brand: "Toyota", model: "Corolla" }; // ❌ cannot do this in Type

 //Classes implementing interfaces
 interface Animal {
  name: string;
  speak(): void;
}

class Dog implements Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  speak() {
    console.log(`${this.name} barks`);
  }
}




//🔹 Interface vs Type
// => Use interface when modeling objects or classes.
// => Use type when modeling unions, primitives, function aliases, or complex types.

