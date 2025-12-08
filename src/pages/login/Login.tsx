import { CustomForm } from "../../components/form/CustomForm";
import { PagesConfig } from "../../config/pages.config";

export function Login() {
  return (
    <div className="d-flex justify-content-center align-items-center h-100">
     <div style={{ width: '100%', maxWidth: 420, marginTop: 200 }}>
       <CustomForm
        title={'Login'}
        descriptionLabel={'Don`t have an account?'}
        buttonLabel={'Login'}
        linkLabel={'Sign up'}
        path={PagesConfig.REGISTER}
      />
     </div>
    </div>
  );
}
