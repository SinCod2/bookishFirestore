import React, { useEffect, useState } from "react";
import { useFirebase } from "../Context/Firebase";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Spinner from "react-bootstrap/Spinner";

const ViewOrder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const firebase = useFirebase();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await firebase.fetchMyOrders();
        setOrders(data);
      } catch (error) {
        console.error("Error fetching orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [firebase]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading your orders...</p>
      </div>
    );
  }

  if (orders.length === 0) {
    return <h4 className="text-center mt-5">No orders found 😕</h4>;
  }

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📦 My Orders</h2>
      <Row>
        {orders.map((order, index) => (
          <Col key={`${order.id}-${index}`} md={4} className="mb-4">
            <Card className="shadow-sm rounded-4 border-0">
              <Card.Img
                variant="top"
                src={order.secure_url || "/no-image.png"}
                onError={(e) => (e.target.src = "/no-image.png")}
                alt={order.bookName || "Book Image"}
                style={{
                  height: "220px",
                  objectFit: "cover",
                  borderTopLeftRadius: "12px",
                  borderTopRightRadius: "12px",
                }}
              />
              <Card.Body>
                <Card.Title className="fw-semibold">
                  {order.bookName || "Untitled Book"}
                </Card.Title>
                <Card.Text className="text-muted">
                  <strong>Price:</strong> ₹{order.bookPrice || "N/A"} <br />
                  <strong>Quantity:</strong> {order.qty || 1} <br />
                  <strong>Total:</strong> ₹
                  {(parseFloat(order.bookPrice || 0) * (order.qty || 1)).toFixed(2)}
                </Card.Text>
                <Button variant="success" disabled className="w-100">
                  ✅ Ordered
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ViewOrder;
