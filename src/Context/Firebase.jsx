import { createContext, useContext, useState } from "react"; //import
import { initializeApp } from "firebase/app";
import { useEffect } from "react";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  doc,
  getDoc,
  query,
  where,
  collectionGroup
} from "firebase/firestore";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
} from "firebase/auth";
const FirebaseContext = createContext(null); //instance creation of FirebaseContext using createcontext method

const firebaseConfig = {
  apiKey: "AIzaSyBpKQ72pN43qwlvQfqF0zqlD2JoIeTyoJ0",
  authDomain: "bookish-fdba7.firebaseapp.com",
  projectId: "bookish-fdba7",
  storageBucket: "bookish-fdba7.firebasestorage.app",
  messagingSenderId: "788272048787",
  appId: "1:788272048787:web:5e05d1b110d6bda139fb66",
};

const firebaseApp = initializeApp(firebaseConfig);
const firebaseAuth = getAuth(firebaseApp);
const googleProvider = new GoogleAuthProvider();
const firestore = getFirestore(firebaseApp);

export const useFirebase = () => useContext(FirebaseContext);

export const FirebaseProvider = (props) => {
  //context provider it will provide context variables and methods to the props passed
  const [user, setuser] = useState(null);
  
  useEffect(() => {
    onAuthStateChanged(firebaseAuth, (user) => {
      if (user) setuser(user);
      else setuser(null);
    });
  }, []);

  const signupUserWithEmailAndPass = (email, password) => {
    createUserWithEmailAndPassword(firebaseAuth, email, password);
  };

  const SignInwithEmailAndPass = (email, password) => {
    return signInWithEmailAndPassword(firebaseAuth, email, password);
  };

  const googleSignin = () => {
    signInWithPopup(firebaseAuth, googleProvider);
  };

  const isLoggedIn = user ? true : false;

  const handlenewListing = async (name, isbn, price, coverpic) => {
    if (!coverpic) return;
    const data = new FormData();
    data.append("file", coverpic); //using cloudinary
    data.append("upload_preset", "bookifyAppImages");
    data.append("cloud_name", "dv1toktem");
    const response = await fetch(
      "https://api.cloudinary.com/v1_1/dv1toktem/image/upload",
      {
        method: "POST",
        body: data,
      }
    ); //use cloudinary api base url

    const { secure_url } = await response.json();
    return await addDoc(collection(firestore, "books"), {
      name,
      isbn,
      price,
      secure_url,
      userId: user.uid,
      userEmail: user.email,
      userDisplayName: user.displayName,
      photoUrl: user.photoURL,
    });
  };

  const getListofAllBooks = () => {
    return getDocs(collection(firestore, "books"));
  };

  const getBookById = async (id) => {
    const docRef = doc(firestore, "books", id);
    const result = await getDoc(docRef);
    return result;
  };
  const placeOrder = async (bookid, qty) => {

  const bookRef = doc(firestore, "books", bookid);

 
  const bookSnap = await getDoc(bookRef);

  if (!bookSnap.exists()) {
    console.error(" Book not found in Firestore");
    return null;
  }

  const bookData = bookSnap.data(); 

  
  const collectionRef = collection(firestore, "books", bookid, "orders");

  const result = await addDoc(collectionRef, {
    useremail: user.email,
    userid: user.uid,
    qty,
    
    bookId: bookid,
    bookName: bookData.name,
    bookPrice: bookData.price,
    secure_url: bookData.secure_url,
    orderedAt: new Date().toISOString(),
  });

  console.log("Order placed:", result.id);
  return result;
};


  const fetchMyOrders = async () => {
    if (!user) {
      console.log("No user logged in");
      return [];
    }
      const ordersQuery = query(
    collectionGroup(firestore, "orders"),
    where("useremail", "==", user.email)
  );
   const querySnapshot = await getDocs(ordersQuery);
    
    const orders = querySnapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
  console.log("Fetched Orders:", orders);
  return orders;
  };
  return (
    <FirebaseContext.Provider
      value={{
        signupUserWithEmailAndPass,
        SignInwithEmailAndPass,
        googleSignin,
        isLoggedIn,
        handlenewListing,
        getListofAllBooks,
        getBookById,
        placeOrder,
        fetchMyOrders,
      }}
    >
      {props.children}
    </FirebaseContext.Provider>
  );
};
