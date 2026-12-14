import { Container, Row, Col, Card } from "react-bootstrap";
import { useSelector } from "react-redux";

function UserDashboard() {

    const { user } = useSelector(
        (state) => state.userState
    );

    const { products, cartItems = [] } = useSelector(
        (state) => state.productState
    );

    const availableProducts = products.filter(
        (p) => Number(p.stock) > 0
    );

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity, 0
    );

    let accountStatus;

    if (user.status === false) {
        accountStatus = "Inactive";
    } else {
        accountStatus = "Active";
    }

    return (
        <Container fluid className="mt-4">

            <h4 className="mb-4">User Dashboard</h4>

            <Row className="g-3">

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>Cart Items</Card.Title>

                            <h2>{cartCount}</h2>

                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>Available Products</Card.Title>

                            <h2>{availableProducts.length}</h2>

                        </Card.Body>
                    </Card>
                </Col>

                <Col xs={12} md={6} lg={4}>
                    <Card className="shadow-sm h-100">
                        <Card.Body>

                            <Card.Title>Account Status</Card.Title>

                            <h2 className="text-success">
                                {accountStatus}
                            </h2>

                        </Card.Body>
                    </Card>
                </Col>

            </Row>

        </Container>
    );
}

export default UserDashboard;