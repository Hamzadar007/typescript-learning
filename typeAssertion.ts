//Type Assertion

//🔹 What is Type Assertion?
//Type assertion is when you tell TypeScript: “Trust me, I know the type better than you do.”

// Angle-bracket syntax
let value: unknown = "hello";
let strLength = (<string>value).length;

// "as" syntax (preferred in React/TSX)
let strLength2 = (value as string).length;
//✅ In RN/React, use as because angle brackets < > clash with JSX.


//React native Refs example

// import { TextInput } from "react-native";
// import { useRef } from "react";

// export default function App() {
//   const inputRef = useRef<TextInput>(null);

//   const focusInput = () => {
//     (inputRef.current as TextInput)?.focus();
//   };

//   return <TextInput ref={inputRef} placeholder="Type here" />;
// }
// 👉 (inputRef.current as TextInput) tells TS “I know this is a TextInput”.

// Non-null Assertion (!)
 //👉 The ! tells TS “this will never be null or undefined.”
 //inputRef.current!.focus();


 let num = "123" as unknown as number;
 //"123" as unknown as number = lying to TypeScript.
//  "123" is a string.

// First assertion: "123" as unknown
// → tells TS: “Pretend this is an unknown type.”

// Second assertion: (unknown) as number
// → tells TS: “Now pretend this unknown is a number.”

// So num is typed as number in TypeScript,
// but at runtime it’s still a string.

let abc : string="avc";
let number:number=abc as unknown as number // but actually at run time it stil "avc" not a number you lie to typescript
