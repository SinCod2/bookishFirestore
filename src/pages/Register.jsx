import React,{useState,useEffect} from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useFirebase} from '../Context/Firebase';
import { useNavigate } from 'react-router-dom';


const RegisterPage = () =>{
  const valuesFromFirebase = useFirebase();
  const navigate = useNavigate();
  const [email,setemail] = useState('');
  const [password,setpassword] = useState('');
  useEffect(()=>{
      if(valuesFromFirebase.isLoggedIn){
            navigate('/');
      }
    },[valuesFromFirebase,navigate])

  const handleSubmit = async (event) => {
        event.preventDefault();
        await valuesFromFirebase.signupUserWithEmailAndPass(email,password);
        setemail("");
        setpassword("");
  }

  return (
    <div className="container mt-5">
           <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control onChange={e=>setemail(e.target.value)} value={email} type="email" placeholder="Enter email" />
        <Form.Text className="text-muted">
          We'll never share your email with anyone else.
        </Form.Text>
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control onChange={e=>setpassword(e.target.value)} value={password}type="password" placeholder="Password" />
      </Form.Group>
      
      <Button variant="primary" type="submit">
        Create Account
      </Button>
    </Form>
    </div>
  )
}

export default RegisterPage;