export function obtenerDiferenciaAnio(year){

  return new Date().getFullYear()- year;
}


export function calcularMarca(marca){

  let incremento;


  switch(marca){


    case 'europeo':
      incremento = 1.30;
      break;

    case 'americano':
      incremento = 1.15;
      break;

    case 'asiatico':
      incremento = 1.05;
      break;
    default:
      break;

  }


  return incremento;
}


export function obtenerPlan(plan){
 
 if(plan=='basico'){
    return 1.2;
 }
 return 1.5;
}