import React,{useState,useEffect} from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import {useFirebase} from '../Context/Firebase';
import {useNavigate} from 'react-router-dom'



const LoginPage = () =>{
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
        try {
      const result = await valuesFromFirebase.SignInwithEmailAndPass(email, password);

      
      alert(`Login successful! Welcome, ${result.user.email}`);

      // clear inputs
      setemail('');
      setpassword('');

      console.log('Login success:', result);
    }catch(error){
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') {
        alert('Invalid email or password. Please try again.');
      } else if (error.code === 'auth/user-not-found') {
        alert('No user found with this email.');
      } else {
        alert(`⚠️ Login failed: ${error.message}`);
      }
      console.error('Login failed:', error);
    }

    }
  

  return (
      <div className="container mt-5">
            <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control onChange={e=>setemail(e.target.value)} value={email} type="email" placeholder="Enter email" />
          
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control onChange={e=>setpassword(e.target.value)} value={password}type="password" placeholder="Password" />
        </Form.Group>
        
        <Button variant="primary" type="submit">
          Login
        </Button>
      </Form>

      <h1 className="mt-5 mb-5">OR</h1>
      <Button variant='danger' onClick={valuesFromFirebase.googleSignin}>SignIn with Google</Button>
      </div>
  )
}

export default LoginPage;