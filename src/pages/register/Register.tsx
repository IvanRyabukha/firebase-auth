import { useState } from "react";
import { CustomForm } from "../../components/form/CustomForm";
import { PagesConfig } from "../../config/pages.config";
import { auth } from '../../firebase.ts';
import { createUserWithEmailAndPassword, signOut } from 'firebase/auth'

export function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showMessage, setShowMessage] = useState(false)
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    setIsLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);

      await signOut(auth);

      setShowMessage(true);
      setPassword('');
      setEmail('');
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }

    setTimeout(() => {
      setShowMessage(false);
    }, 3000);
  };

  if (error) {
    return <div>{error}</div>
  }

  return (
    <div className="d-flex justify-content-center align-items-center h-100">
      <div style={{ width: '100%', maxWidth: 420, marginTop: 200 }}>
        <CustomForm
          title={'Register'}
          descriptionLabel={'Already have an account? Then'}
          buttonLabel={'Sign Up'}
          linkLabel={'Log in'}
          path={PagesConfig.LOGIN}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          isLoading={isLoading}
          onSubmin={handleRegister}
        />

        {showMessage && <div>Register successes! Go to login</div>}
      </div>
    </div>
  )
}
