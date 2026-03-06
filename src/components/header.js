import React from 'react';
import styled from '@emotion/styled';


const ContenedorHeader = styled.header`
    backgrounnd-color:#26c6da;
    padding:10px;
    font-weight:bold;
    color:#fff;     

`;


const TextoHeader = styled.h1`
  font-size:2rem;
  font-family:'Slabo 27px', serfi;
  text-align:center;
  margin:0;     

`;
const Header = ({ titulo }) => {
    return (
        <ContenedorHeader>
          <TextoHeader>
            {titulo}
          </TextoHeader> 

        </ContenedorHeader>
    );
};
 
export default Header;
