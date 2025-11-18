import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { useFirebase } from '../Context/Firebase';
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Form from 'react-bootstrap/Form'

const Details = () => {
  const params = useParams();
  const firebase = useFirebase();
  const [data,setdata] = useState(null);
  const [qty,setqty] =  useState(1);
  const navigate = useNavigate();
  useEffect(()=>{
    firebase.getBookById(params.bookid).then(value=>setdata(value.data()))
  },[firebase, params.bookid])
  if(data == null){
    return <h1>Loading...</h1>
  }
  return (
     <div className="container mt-5">
  <div className="row justify-content-center">
    <div className="col-md-6">
      <Card className="shadow-lg border-0 rounded-4">
        <Card.Img
          variant="top"
          src={data.secure_url}
          alt={data.name}
          style={{ height: "400px", objectFit: "cover" }}
        />
        <Card.Body>
          <Card.Title className="fs-3 fw-semibold mb-3">
            {data.name}
          </Card.Title>

          <Card.Text className="fs-5 mb-2">
            <strong>ISBN:</strong> {data.isbn}
          </Card.Text>

          <Card.Text className="fs-5 mb-2">
            <strong>Price:</strong> ₹{data.price}
          </Card.Text>

          {data.userEmail && (
            <Card.Text className="text-muted">
              <strong>Uploaded by:</strong> {data.userEmail}
            </Card.Text>
          )}

          <Form.Group className="mt-3" controlId="quantityInput">
  <Form.Label><strong>Quantity:</strong></Form.Label>
  <Form.Control
    type="number"
    min="1"
    value={qty}
    onChange={(e) => setqty(Math.max(1, Number(e.target.value)))}
    style={{ width: "100px" }}
  />
</Form.Group>

          

          <div className="d-flex justify-content-between align-items-center mt-4">
            <Button onClick={()=>{const result = firebase.placeOrder(params.bookid,qty);console.log('order placed',result)}} variant="primary">Buy Now</Button>
            
          </div>
        </Card.Body>
      </Card>

      
      <div className="text-center mt-3">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate(-1)}
          className="px-4"
        >
          ← Back
        </Button>
      </div>
    </div>
  </div>
</div>

   
  )
}

export default Details;