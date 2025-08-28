// Never

//never is used when something cannot happen.

//Practical cases: error functions, infinite loops, and exhaustive type checks.

function infinite():never{
    while(true){

    }
}


//Exhaustiveness checking in switch or unions
type Shape = { kind: "circle", radius: number } 
           | { kind: "square", side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius * shape.radius;
    case "square":
      return shape.side * shape.side;
    default:
      // if a new kind is added, TypeScript forces you to handle it
      const _exhaustive: never = shape; 
      throw new Error(`Unhandled shape: ${_exhaustive}`);
  }
}



//Unknown DataType

let data: unknown;

data = "Hello";
data = 42;
data = { name: "Hamza" };

// ❌ Can't use directly
// console.log(data.toUpperCase()); // Error: Object is of type 'unknown'

// ✅ Must check first
if (typeof data === "string") {
  console.log(data.toUpperCase()); // Safe
}

