import { CustomForm } from "../../components/form/CustomForm";
import { PagesConfig } from "../../config/pages.config";

export function Register() {
  return (
    <div className="d-flex justify-content-center align-items-center h-100">
      <div style={{ width: '100%', maxWidth: 420, marginTop: 200 }}>
        <CustomForm
          title={'Register'}
          descriptionLabel={'Already have an account? Then'}
          buttonLabel={'Sign Up'}
          linkLabel={'Log in'}
          path={PagesConfig.LOGIN}
        />
      </div>
    </div>
  )
}
