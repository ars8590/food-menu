import { Col } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Badge } from 'react-bootstrap';
import './ProductCard.css';

function ProductCard({ singleProduct, onAddToCart }) {
  return (
    <>
      <Col className="mt-3" md={3}>
     <Card>
        <Card.Img variant="top" src={singleProduct.image} className='product-img' />

        <Card.Body>
          <Card.Title>
            {singleProduct.name}
          </Card.Title>

          <h5>₹{singleProduct.price}</h5>
     <div className="d-flex flex-wrap gap-2 mb-3">
  <Badge bg={singleProduct.isAvailable ? 'success' : 'secondary'}>
    {singleProduct.isAvailable ? 'Available' : 'Currently Unavailable'}
  </Badge>

  <Badge bg={singleProduct.isVeg ? 'success' : 'danger'}>
    {singleProduct.isVeg ? 'Veg' : 'Non-Veg'}
  </Badge>
</div>
<Button
  variant="dark"
  disabled={!singleProduct.isAvailable}
  onClick={() => onAddToCart(singleProduct)}
>Order</Button>
        </Card.Body>
      </Card>
      </Col>


    </>
  );
}

export default ProductCard;