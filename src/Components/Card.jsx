import React from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

import { useNavigate } from 'react-router-dom';


const BookCard = (props) => {
  const navigate = useNavigate();
  return (
     
    <Card style={{ width: '18rem', margin: '1rem' }}>
      
      <Card.Img
        variant="top"
        src={props.secure_url}
        alt={props.name}
        style={{ height: '250px', objectFit: 'cover' }}
      />

      <Card.Body>
        <Card.Title>{props.name}</Card.Title>
        <Card.Text>
          ISBN: {props.isbn} <br />
          Price: ₹{props.price}
        </Card.Text>

        <Button onClick={e=>navigate(`/book/view/${props.id}`)} variant="primary">View Details</Button>
      </Card.Body>
    </Card>
    

  )
}

export default BookCard;
