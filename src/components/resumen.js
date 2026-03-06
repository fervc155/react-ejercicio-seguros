import React,{Fragment} from 'react';
import styled from '@emotion/styled';


const ContenedorResumen =  styled.div`

  background-color:#00838f;
  padding:1rem;
  color:white;
  text-align:center; 


    margin-top: 1rem;

`;
const Resumen = ({ resumen }) => {

  if(Object.keys(resumen).length)
    return ( 
      <ContenedorResumen>
        <h2>Resumen</h2>
        <ul>
          <li>Anio: {resumen.datos.anio}</li>
          <li>Marca: {resumen.datos.marca}</li>
          <li>Plan: {resumen.datos.plan}</li>
        </ul>
        <span>Total: </span>

      </ContenedorResumen>
        
    );

  return null;
};

 
export default Resumen;
