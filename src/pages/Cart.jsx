import { Button, Container, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Cart({ items, onChangeQuantity }) {
  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <Container className="py-4">
      <div className="d-flex justify-content-between align-items-center gap-2 mb-3">
        <h1 className="h3 mb-0">Your Cart</h1>

        <Button as={Link} to="/" variant="outline-dark">
          Back to Menu
        </Button>
      </div>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <Table responsive className="align-middle">
          <thead>
            <tr>
              <th scope="col">Food</th>
              <th scope="col">Price</th>
              <th scope="col">Quantity</th>
              <th scope="col">Subtotal</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>₹{item.price}</td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline-secondary"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => onChangeQuantity(item.id, -1)}
                    >
                      −
                    </Button>

                    <span>{item.quantity}</span>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline-secondary"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => onChangeQuantity(item.id, 1)}
                    >
                      +
                    </Button>
                  </div>
                </td>
                <td>₹{item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <div className="border-top pt-3">
        <p className="mb-1">Distinct foods: {items.length}</p>
        <p className="mb-1">Total quantity: {totalQuantity}</p>
        <p className="fw-bold mb-0">Total price: ₹{totalPrice}</p>
      </div>
    </Container>
  );
}

export default Cart;