//An enum (enumeration) is a way to define a set of named constants.


//Numeric Enum

enum bgColor{
    Primary,
    Secondary
}

console.log("Numeric enum",bgColor.Primary); //0


//String Enum

enum Theme {
  Light = "light",
  Dark = "dark",
  System = "system"
}

let currentTheme: Theme = Theme.Dark;

console.log(currentTheme); // "dark"
