
import { Container, Button } from 'react-bootstrap';

const Home = () => {
  return (
    // Use utility classes like p-5 (padding), mb-4 (margin bottom), bg-light (background color), and rounded-3
    <div className="p-5 mb-4 bg-light" id='home'>
      <Container fluid className="py-5">
        <h1 className="display-5 fw-bold">Everything For You</h1>
        <p className="col-md-8 fs-4">
            Your journey toward a brighter future starts here. Welcome to University of Udiao, where passion meets purpose.
        </p>
        <Button variant="primary" size="lg">
          Example button
        </Button>
      </Container>
    </div>
  );
};

export default Home;
