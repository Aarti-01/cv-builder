import { Container, Row, Col } from "react-bootstrap";

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <Container fluid className="vh-100">
      <Row className="h-100">
        <Col
          md={6}
          className="d-none d-md-flex flex-column justify-content-between p-5 text-white"
          style={{ background: "var(--gradient)" }}
        >
          <div>
            <h4 className="fw-bold">📄 CV Builder</h4>
          </div>

          <div>
            <h1 className="fw-bold mb-3">{title}</h1>
            <p className="fs-5 opacity-75">{subtitle}</p>

            <ul className="mt-4 list-unstyled">
              <li className="mb-2">✔ Professional templates</li>
              <li className="mb-2">✔ ATS friendly resumes</li>
              <li className="mb-2">✔ Download as PDF</li>
              <li>✔ Share anywhere</li>
            </ul>
          </div>

          <small className="opacity-75">
            Trusted by 10,000+ professionals
          </small>
        </Col>

        <Col
          md={6}
          className="d-flex align-items-center justify-content-center"
        >
          {children}
        </Col>
      </Row>
    </Container>
  );
}
