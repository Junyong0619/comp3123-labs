import { Card, Row, Col, Button, Image } from 'react-bootstrap';

function PersonCard({ person }) {
  const { name, login, picture, gender, location, email, dob, registered, phone, cell } = person;
  const address = `${location.street.number} ${location.street.name}, ${location.city}, ${location.state}, ${location.country} - ${location.postcode}`;

  const rows = [
    ['User Name', login.username],
    ['Gender', gender.toUpperCase()],
    ['Time Zone Description', location.timezone.description],
    ['Address', address],
    ['Email', email],
    ['Birth Date and Age', `${dob.date} (${dob.age})`],
    ['Register Date', registered.date],
    ['Phone#', phone],
    ['Cell#', cell],
  ];

  return (
    <Card className="m-3" style={{ backgroundColor: '#17a2b8' }}>
      <Card.Header className="fw-bold">
        {name.title} {name.first} {name.last} - {login.uuid}
      </Card.Header>
      <Card.Body>
        <Row>
          <Col md={3} className="text-center">
            <Image src={picture.large} roundedCircle width={180} />
            <div className="mt-3">
              <Button variant="primary">Details</Button>
            </div>
          </Col>
          <Col md={9}>
            {rows.map(([label, value]) => (
              <Row key={label} className="mb-2">
                <Col sm={3} className="text-end fw-semibold">{label}:</Col>
                <Col sm={9}>{value}</Col>
              </Row>
            ))}
          </Col>
        </Row>
      </Card.Body>
    </Card>
  );
}

export default PersonCard;