import Header from './components/header';
import {useState} from 'react';
import Resumen from './components/resumen';
import Total from './components/total';
import styled from '@emotion/styled';
import Formulario from './components/formulario';
const Contenedor = styled.div`
    max-width:600px;
    margin:0 auto;


 `;

const ContenedorFormulario = styled.div`
  background-color:#fff;
  padding:3rem;  

 `;
function App() {

  const [resumen,setResumen] =  useState({});

  return (

    <Contenedor>
     <Header titulo='Cotizador de seguros' />
      <ContenedorFormulario>
        <Formulario setResumen={setResumen}/>
        <Resumen resumen={resumen}/>

        <Total resumen={resumen} />
      </ContenedorFormulario>

    </Contenedor>
  );
}

export default App;
