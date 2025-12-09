import { useState } from "react";
import { CustomForm } from "../../components/form/CustomForm";
import { PagesConfig } from "../../config/pages.config";
import { useNavigate } from "react-router-dom";
import { auth } from '../../firebase.ts';
import { signInWithEmailAndPassword } from 'firebase/auth';

export function Login() {
  const navigation = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setIsLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigation('/profile');
    } catch (error: any) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (error) {
    return <div>{error}</div>
  }

  return (
    <div className="d-flex justify-content-center align-items-center h-100">
      <div style={{ width: '100%', maxWidth: 420, marginTop: 200 }}>
        <CustomForm
          title={'Login'}
          descriptionLabel={'Don`t have an account?'}
          buttonLabel={'Login'}
          linkLabel={'Sign up'}
          path={PagesConfig.REGISTER}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          isLoading={isLoading}
          onSubmin={handleLogin}
        />
      </div>
    </div>
  );
}
