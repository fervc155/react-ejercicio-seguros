import styled from '@emotion/styled';


const ErrorTag = styled.p`
    background: #ff000040;
    padding: 1rem;
    text-align: center;
    font-size: 20px;
    color: red;
`;

const Error = ({ error }) => {

  if(error)
    return (
        <ErrorTag>{error}</ErrorTag>
    );

  return null;
};

 
export default Error;
