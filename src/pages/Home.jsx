import { Col, Container, Form, Row } from 'react-bootstrap';

import Header from '../components/Header';
import { useSelector } from 'react-redux';
import ProductCard from '../components/ProductCard';

function Home({ onAddToCart, cartCount }) {

  const { products } = useSelector((state) => state.productState);

  // Your existing return goes here
  return (
    <Container>
      <h2 className="text-center mt-4">MENU</h2>

   

      <Row xs={1} sm={2} lg={4} className="g-3 mb-3">
        <Col>
          <Form.Group controlId="categoryFilter">
            <Form.Label>Category</Form.Label>
            <Form.Select>
              <option value="all">All</option>
              <option value="Burger">Burger</option>
              <option value="Pizza">Pizza</option>
              <option value="Pasta">Pasta</option>
              <option value="Salad">Salad</option>
              <option value="Dessert">Dessert</option>
              <option value="Beverage">Beverage</option>
              <option value="Sides">Sides</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col>
          <Form.Group controlId="dietFilter">
            <Form.Label>Diet</Form.Label>
            <Form.Select>
              <option value="all">All Foods</option>
              <option value="veg">Vegetarian</option>
              <option value="non-veg">Non-Vegetarian</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col>
          <Form.Group controlId="availabilityFilter">
            <Form.Label>Availability</Form.Label>
            <Form.Select>
              <option value="all">All Foods</option>
              <option value="available">Available Foods Only</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col>
          <Form.Group controlId="sortBy">
            <Form.Label>Sort by</Form.Label>
            <Form.Select>
              <option value="default">Default order</option>
              <option value="price-low">Price — Low to High</option>
              <option value="price-high">Price — High to Low</option>
              <option value="rating-high">Rating — Highest to Lowest</option>
              <option value="rating-low">Rating — Lowest to Highest</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>

      <Row>
    {products.map((singleProduct) => (
  <ProductCard
    key={singleProduct.id}
    singleProduct={singleProduct}
    onAddToCart={onAddToCart}
  />
))}
      </Row>
    </Container>
  );
}

export default Home;