  import React,{useEffect, useState} from 'react';
  import { useFirebase } from '../Context/Firebase';
  import BookCard from '../Components/Card';



  const HomePage = () =>{
    const firebase  = useFirebase();
    const [books,setbooks]  = useState([]);
    useEffect(()=>{
      firebase.getListofAllBooks().then((books) => {
        setbooks(books.docs)
      })
    },[])
    return (
        <div className="d-flex flex-row flex-wrap gap-3 justify-content-center" >
          {books.map(book=><BookCard key={book.id} id={book.id} {...book.data()}/>)}
        </div>
    )
  }

  export default HomePage;