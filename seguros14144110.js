//Detalle variables
//Precio Fijo seguro
var precio_base = 2000

//Detalle recargos asegurado
var edad_18 = 0.1 
var edad_25 = 0.2 
var edad_50 = 0.3 
//Detalle recargos conyugue
var casado_18 = 0.1 
var casado_25 = 0.2 
var casado_50 = 0.3 
//Detalle recargos hijos

// Valores de los recargos de los hijos
var hijos_recargo = 0.2 // 20%
var total_hijos = 0

//Variables recargos
var recargo = 0
var recargo_total = 0
var recargo_conyugue = 0
var gran_total = 0


//Inicio Asegurado
var nombre = prompt("Bienvenido ingresa su nombre, por favor")
var edad = prompt("Ingrea tus edad en numeros ")
if (edad <=18){
  alert ("El asegurado " + nombre + " debe ser mayor de edad para aplicar")
}
if (edad >= 18){
 if (edad >= 18 && edad <= 24){
    recargo = precio_base * edad_18
    recargo_total = precio_base + recargo
  }
  if (edad >= 25 && edad <= 49){
    recargo = precio_base * edad_25
    recargo_total = precio_base + recargo
  }
  if (edad >= 50){
    recargo = precio_base * edad_50
    recargo_total = precio_base + recargo
  }
}
//Condcion Conyugue
var casado = prompt("Es usted Casado? SI/NO").toUpperCase()
//var nombre = prompt("Ingrese nombre de conyuge, por favor")
if (casado == "SI") {
   
   var edad_conyugue = parseInt(prompt("Edad de su Conyugue?"))
 
 if (edad_conyugue <= 18 ) {
   alert ("Su Conyugue no puede optar al seguro")   
 }
}

if (edad_conyugue >= 18){
  
  if (edad_conyugue >= 18 && edad_conyugue <= 24) {
    recargo_conyugue = precio_base * casado_18
    
  }
  if (edad_conyugue >= 25 && edad_conyugue <= 49) {
    recargo_conyugue = precio_base * casado_25
   
  }
  if (edad_conyugue >= 50)
  recargo_conyugue = precio_base * casado_50
  }
//Datos Hijos
var hijos = parseInt(prompt("Cuantos hijos tiene? (Si no tiene escriba 0)"))

if (hijos > 0){
  total_hijos = precio_base * hijos_recargo
  
}
 gran_total = precio_base + recargo + recargo_conyugue + total_hijos
//Resultado Cotizacion
alert (
  "cotizacion realizada exitosamente; se detalla de la siguiente Manera\n"
  + "Bienvenido apreciable " + nombre + "\n"
  + "Costor del Seguro " + precio_base + "\n"
  + "Costo de recargo segun edad " + recargo + "\n"
  + "Costo de recargo segun edad Conyugue " + recargo_conyugue + "\n"
  + "Recargo por cada hijo " + total_hijos + "\n"
  + "Total de poliza " + gran_total
  + "Asegurado y conyugue de 18 a 24 años se le realizar un recargo de 10% sobre el precio base"
+ "Asegurado y conyugue de 25 a 49 años se le realizar un recargo de 20% sobre el precio base"
+ "Asegurado y conyugue de 50 o mas años se le realizar un recargo de 30% sobre el precio base"
+ "Se Realiza un recargo del 20% sobre el precio base por cada hijo que tenga el asegurado")