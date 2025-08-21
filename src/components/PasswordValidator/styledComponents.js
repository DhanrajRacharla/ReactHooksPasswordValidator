import styled from 'styled-components'

export const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #eef2f7;
  display: flex;
  justify-content: center;
  align-items: center;
`

export const PasswordContainer = styled.div`
  background-color: #ffffff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  text-align: center;
  width: 90%;
  max-width: 400px;
`

export const Heading = styled.h1`
  font-size: 28px;
  color: #0b0c10;
  margin-bottom: 12px;
  font-family:"Roboto";
`

export const P = styled.p`
  font-size: 16px;
  color: #5a7184;
  margin-bottom: 24px;
`

export const Input = styled.input`
  width: 100%;
  padding: 12px;
  font-size: 16px;
  border: 2px solid #cbd2d9;
  border-radius: 8px;
  outline: none;
  margin-bottom: 16px;
  transition: border-color 0.3s;

  &:focus {
    border-color: #0b69ff;
  }
`

export const ErrorMsg = styled.p`
  color: #ff0b37;
  font-size: 14px;
  margin-top: -8px;
`
