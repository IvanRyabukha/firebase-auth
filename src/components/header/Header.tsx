import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { PagesConfig } from "../../config/pages.config";
import { useAppSelector } from "../../app/store/hooks/hooks";
import { auth } from '../../firebase.ts';
import { signOut } from 'firebase/auth';

export function Header() {
  const user = useAppSelector(state => state.auth.user);
  const navigation = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation('/');
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand>
          <Link to={PagesConfig.HOME}>React-Bootstrap</Link>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto gap-3 align-items-center">
            {user ? (
              <>
                <Link to={PagesConfig.PROFILE}>Profile</Link>
                <Button variant="danger" onClick={handleLogout}>LogOut</Button>
              </>
            ) : (
              <Link to={PagesConfig.LOGIN}>Login</Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
