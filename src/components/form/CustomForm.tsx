import { Button, Card, Form, Spinner } from 'react-bootstrap';
import { Link } from 'react-router-dom';

interface Props {
  title: string;
  buttonLabel: string;
  descriptionLabel: string;
  linkLabel: string;
  path: string;
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (password: string) => void;
  isLoading: boolean;
  onSubmin: () => void;
}

export function CustomForm({
  title,
  buttonLabel,
  descriptionLabel,
  linkLabel,
  path,
  isLoading,
  onSubmin,
  email,
  setEmail,
  password,
  setPassword
}: Props) {
  return (
    <Card className="shadow-sm">
      <Card.Body>
        <h2 className="mb-3 text-center">{title}</h2>
        <Form onSubmit={(e) => {
          e.preventDefault();
          onSubmin();
        }}>
          <Form.Group className="mb-3" controlId="formBasicEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}/>
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Group>

          <Button variant="primary" type="submit" className="w-100 mb-2">
            {isLoading ? <Spinner size='sm' role='status' animation='border'/> : buttonLabel}
          </Button>

          <div className="text-center">
            <small className="text-muted">
              {descriptionLabel} <Link to={path}>{linkLabel}</Link>
            </small>
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}
