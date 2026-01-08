import React, { use, useState } from 'react';
import Progres from './Progres';
import Container from './Container';
import Cartticket from './Cartticket';
import TaskCart from './TaskCart';
import ResolvedCard from './ResolvedCard';
import { toast } from 'react-toastify';



const OrderContainer = ({promise}) => {
    const data =use(promise);
    //  console.log(orders);
        const [orders,setOrders] =useState(data)

     const [ticketingItems,setTiketingItems] = useState([]);
      const [taskingCart, setTaskingCart] = useState([]); 

      const handleOrder = (order) => {
            console.log(order);
            
  //age chek koro cooking e order ache kina
            const isExist = ticketingItems.find((item) => item.id == order.id);

                if(isExist) {
                    toast("In Progress!")
                    return;
                }

        //Resolved Items er vitore click koraa order k dhukabo.
        const newTicketingItmes =[...ticketingItems,order];
        setTiketingItems(newTicketingItmes);
        };
          
        const handleTask =(order) =>{
            // console.log(order)
            // 1.Resolved Task er vitore order k dhukabo
            const newTaskingCart =[...taskingCart,order];
            setTaskingCart(newTaskingCart);
            // 2.task ar vitore theke card ta ke remove   korba
            const remaining =ticketingItems.filter((item) => item.id !== order.id);
           setTiketingItems(remaining);

           const  remainingCard = orders.filter((item) => item.id !==order.id);
           setOrders(remainingCard);
        }
    return (
        <div>

            <Progres 
            ticketTotal={ticketingItems.length} 
            orderTotal={orders.length}
            Resolved={taskingCart.length}></Progres>
     <Container>
                   <section className='py-10 grid grid-cols-1 lg:grid-cols-12 gap-5'>
            <div className='lg:col-span-8'>
                    <h2 className='font-bold text-2xl'>Customer Tickets</h2>
                     <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                { orders.map(item=> (
                    <Cartticket 
                    handleOrder={handleOrder} 
                    key={item.id} order={item}></Cartticket>
                    ))}
            </div>
            </div>
           
                    
   {/* Task Status */}
            <div className='lg:col-span-4 space-y-5'>
                <h2 className='font-bold text-2xl'>Task Status</h2>
                <div className='shadow p-15 space-y-5'>
                    {ticketingItems.map((order) => (
                        // <h2>{order.title}</h2>
                      <TaskCart 
                      handleTask={handleTask} key={order.id} order={order}></TaskCart>
                    ))}
                </div>
                <h2 className='font-bold text-2xl'>Resolved Task</h2>
                <div className='shadow p-15'>{taskingCart.map((order) => (
                    <ResolvedCard key={order.id} order={order}></ResolvedCard>
                ))} </div>
            </div>

            </section>
     </Container>
        </div>
    );
};

export default OrderContainer;



