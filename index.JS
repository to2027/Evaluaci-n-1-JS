// JavaScript Evaluation – IF / ELSE Practice

// Topics: variables, data types, operators, comparisons, logical operators


// --------------------------------------------------

// Task 1: Verificación de edad para descuento

// Estás creando un sistema de descuentos.

// - Declara una variable llamada edad.
let edad = 75;
// - Si la edad es mayor o igual a 60, muestra "Descuento aplicado".
if(edad >= 60){
    console.log("Descuento aplicado");
}else{
    console.log("Sin descuento");
}
// - De lo contrario, muestra "Sin descuento".


// --------------------------------------------------

// Task 2: Número mayor

// Estás comparando dos números.

// - Declara dos variables llamadas num1 y num2.
let num1 = 9;
let num2 = 14;
// - Si num1 es mayor que num2, muestra "num1 es mayor".
if(num1 > num2){
    console.log("num1 es mayor");
}else{
    console.log("num2 es mayor o igual");
}
// - De lo contrario, muestra "num2 es mayor o igual".


// --------------------------------------------------

// Task 3: Saldo mínimo

// Estás desarrollando una app bancaria.

// - Declara una variable llamada saldo.
let saldo = 41;
// - Si el saldo es mayor o igual a 50,
if(saldo >= 50){
    console.log("Transacción aprobada");
}else{
    console.log("Saldo insuficiente");
}
// muestra "Transacción aprobada".

// - De lo contrario, muestra "Saldo insuficiente".


// --------------------------------------------------

// Task 4: Disponibilidad de producto

// Estás creando un verificador de inventario.

// - Declara una variable llamada stock.
let stock = 5;
// - Si el stock es mayor que 0,
if(stock > 0){
    console.log("Producto disponible");
}else{
    console.log("Producto agotado");
}
// muestra "Producto disponible".

// - De lo contrario, muestra "Producto agotado".


// --------------------------------------------------

// Task 5: Estado de inicio de sesión

// Estás verificando si un usuario puede acceder a una plataforma.

// - Declara dos variables:

// isLoggedIn (boolean)
isLoggedIn = true;
// hasSubscription (boolean)
hasSubscription = false;

// - Si el usuario ha iniciado sesión Y tiene una suscripción,
if(isLoggedIn && hasSubscription){
    console.log("Acceso permitido");
}else{
    console.log("Acceso denegado");
}
// muestra "Acceso permitido".

// - De lo contrario, muestra "Acceso denegado".


// --------------------------------------------------

// Task 6: Weekend Check

// You are building a calendar app.

// - Declare a variable called day.
let calledDay = "Monday";
// - If the day is "Saturday" OR "Sunday",
if(calledDay != "Saturday" || calledDay != "Sunday"){
    console.log("It's weekday");
}else{
    console.log("It's the weekend");
}
// display "It's the weekend".

// - Otherwise, display "It's a weekday".


// --------------------------------------------------

// Task 7: Password Check

// You are coding a login system.

// - Declare a variable called password.
let password = "food123";
// - Check if the password is equal to "admin123".
if(password != "admin123"){
    console.log("Incorrect password");
}else{
    console.log("Login succesful");
}
// - If it is correct, display "Login successful".

// - Otherwise, display "Incorrect password".


// --------------------------------------------------

// Task 8: Temperature Alert

// You are developing a weather app.

// - Declare a variable called temperature.
let temperature = 25;
// - If the temperature is greater than 30, display "Hot weather".
if(temperature > 30){
    console.log("Hot weather");
}else{
    console.log("Normal weather");
}
// - Otherwise, display "Normal weather".


// --------------------------------------------------

// Task 9: Exam Result

// A student has taken an exam.

// - Declare a variable called score.
let score = 40;
// - If the score is greater than or equal to 60, display "Passed".
if(score >= 60){
    console.log("Passed");
}else{
    console.log("Failed");
}
// - Otherwise, display "Failed".


// --------------------------------------------------

// Task 10: Username Validation

// You are validating a username.

// - Declare a variable called username.
let userName = "";
// - If the username is NOT empty (username !== ""),
if(userName !== ""){
    console.log("Username valid");
}else{
    console.log("Username cannot be empty");
}
// display "Username valid".

// - Otherwise, display "Username cannot be empty".