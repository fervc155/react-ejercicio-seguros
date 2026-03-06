import React,{useState} from 'react';
import styled from '@emotion/styled';
import Error from './error';
import {obtenerDiferenciaAnio,calcularMarca,obtenerPlan} from '../helper';

const Campo = styled.div`
    display:flex;
    margin-bottom:1rem;
    align-items:center;


 `;


 const Label = styled.label`
  flex:0 0 100px;


  `;


const Select =styled.select`
  display:block;
  width:100%;
  padding:1rem;
  border:1px solid #e1e1e1;
  -webkit-appearance:none;  

   `;


const Radio = styled.input`
  margin:0 1rem;


`;

const Boton = styled.button`
  background-color:#00838f;
  font-size:16px;
  width:100%;
  padding:1rem;
  color:#fff;
  text-transform:uppercase;
  font-weight:bold;
  border:none;
  cursor:pointer;
  transition: all 0.3s ease;
  margin-top:1rem;
  &:hover{
    background-color:#26c6da;
    cursor:pointer;
  } 


`;

const Formulario = ({ setResumen }) => {


  const [datos,setDatos]= useState({marca:'',anio:'',plan:''});
  const [error,setError] = useState(false);

  const leerDatos = e=>{

    setError(false);

    setDatos({
      ...datos,
      [e.target.name]:e.target.value
    });

    console.log(datos);


  }


  const cotizar = e=>{
    e.preventDefault();


    for(let k in datos){
      if(datos[k].trim()==''){
        setError(`El campo ${k} esta vacio`);
        return;
      }
    }

    setError(false);

    let resultado = 2000;

    const diferencia =obtenerDiferenciaAnio(datos.anio);

    resultado -=((diferencia * 3) * resultado )/ 100;

    resultado = calcularMarca(datos.marca) * resultado;

    resultado *= obtenerPlan(datos.plan);

    resultado = parseFloat(resultado).toFixed(2);

    setResumen({cotizacion:resultado,datos})
  }




    return (
        <form>

        <Error error={error}/>
          <Campo>
            <Label htmlFor="">Marca</Label>
            <Select value={datos.marca} onChange={leerDatos} name="marca" id="">
              <option value="">==seleccione==</option>
              <option value="americano">Americano</option>
              <option value="europeo">Europeo</option>
              <option value="asiatico">Asiatico</option>
            </Select>
          </Campo>
 
          <Campo>
            <Label htmlFor="">Anio</Label>
            <Select value={datos.anio} onChange={leerDatos}  name="anio" id="">
                <option value="">-- Seleccione --</option>
                    <option value="2021">2021</option>
                    <option value="2020">2020</option>
                    <option value="2019">2019</option>
                    <option value="2018">2018</option>
                    <option value="2017">2017</option>
                    <option value="2016">2016</option>
                    <option value="2015">2015</option>
                    <option value="2014">2014</option>
                    <option value="2013">2013</option>
                    <option value="2012">2012</option>
            </Select>
          </Campo>
          <Campo>
            <Label htmlFor="">Plan</Label>
            <Radio onChange={leerDatos}  type="radio" checked={datos.plan == 'basico'} name="plan" value="basico"/> Basico
            <Radio  onChange={leerDatos} type="radio" checked={datos.plan == 'completo'} name="plan" value="completo"/> Completo
          </Campo>
          <Boton onClick={cotizar} type="button">Cotizar</Boton>
        </form>
    );
};

 

export default Formulario;
