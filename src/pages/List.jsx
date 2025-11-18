import React, { useState,useRef } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useFirebase } from '../Context/Firebase';
const ListingPage = () => {
  const valuesFromFirebase = useFirebase();
  const fileInputRef = useRef(null);

 const [name,setname] = useState('');
 const [isbnnum,setisbnnum] = useState('');
 const [price,setprice] = useState('');
 const [coverpic,setcoverpic] = useState('');

const handleSubmit = async (event)=>{
  event.preventDefault();
  await valuesFromFirebase.handlenewListing(name,isbnnum,price,coverpic);
  setname("");
  setisbnnum("");
  setprice("");
  setcoverpic(null);

  if (fileInputRef.current) {
    fileInputRef.current.value = null;
  }


}
  return (
     <div className="container mt-5">
           <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Book Name</Form.Label>
        <Form.Control onChange={e=>setname(e.target.value)} value={name} type="text" placeholder="Enter Book name" />
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Price</Form.Label>
        <Form.Control onChange={e=>setprice(e.target.value)} value={price} type="text" placeholder="Enter price" />
        
      </Form.Group>
     <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>ISBN Number</Form.Label>
        <Form.Control onChange={e=>setisbnnum(e.target.value)} value={isbnnum}type="text" placeholder="Enter ISBN number" />
      </Form.Group>
      

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Cover Picture</Form.Label>
        <Form.Control ref={fileInputRef} onChange={e => setcoverpic(e.target.files[0])} type="file" />

      </Form.Group>


      <Button variant="primary" type="submit">
        Create
      </Button>
    </Form>

   
    
    </div>
  )
}

export default ListingPage;