import { Suspense } from 'react';
import './App.css'
import Footer from './components/Footer'

import Navbar from './components/Navbar'
import OrderContainer from './components/OrderContainer';
import { ToastContainer } from 'react-toastify';



const costomarOrder = ()=> fetch("./Costomar.json") .then((res) => res.json());

function App() {
  const costomarPromisc = costomarOrder();
  // console.log(costomarPromisc);


  return (
    <div>
          <Navbar/>

         
          <section>
            <Suspense fallback={"Loading"}>
               <OrderContainer promise={costomarPromisc}></OrderContainer>
            </Suspense>
          </section>
          <ToastContainer></ToastContainer>
           <h2>Main section</h2>
         

         <Footer/>
    </div>
  )
  
}

export default App
