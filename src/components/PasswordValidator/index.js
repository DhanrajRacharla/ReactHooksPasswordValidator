import {useState} from 'react'

import {
  AppContainer,
  PasswordContainer,
  Heading,
  P,
  Input,
  ErrorMsg,
} from './styledComponents'

const PasswordValidator = () => {
  const [passwordInput, setPassword] = useState('')

  const updatePassword = e => setPassword(e.target.value)

  return (
    <AppContainer>
      <PasswordContainer>
        <Heading>Password Validator</Heading>
        <P>Check how strong and secure is your password</P>
        <Input
          value={passwordInput}
          type="password"
          onChange={updatePassword}
        />
        {passwordInput.length < 8 && (
          <ErrorMsg>Your password must be at least 8 characters</ErrorMsg>
        )}
      </PasswordContainer>
    </AppContainer>
  )
}

export default PasswordValidator