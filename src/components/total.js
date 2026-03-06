import React from  'react';
import styled from '@emotion/styled';


const Totalc =  styled.div`

  background-color:#e56347;
  padding:1rem;
  color:white;
  text-align:center; 


    font-weight: bold;
    font-size: 30px;
    margin-top: 1rem;

`;
const Total = ({ resumen }) => {

    if(resumen.cotizacion)
    return (
        <Totalc>
          <p>Total: {resumen.cotizacion}</p>

        </Totalc>
    );

  return null
};

 
export default Total;
