import React from 'react';

const Cartticket = ({order,handleOrder}) => {
    // console.log(order);

       
    return ( 
         <div 
            onClick={() => handleOrder(order)}
             className="border-2 border-gray-300 p-4 shadow-lg w-[400px] cursor-pointer  
              hover:shadow-xl transition ticket-card" >

              <div className="flex justify-between">
                <h1 className="font-bold ticket-title">{order.title}</h1>
                <button className="btn btn-active btn-success rounded-2xl">
                  <span
                    className="circle rounded-full w-4 h-4 bg-[#02A53B] inline-block"
                  ></span
                  >Open
                </button>
              </div>
              <p> {order.description}</p>
              <div className="flex justify-between mt-1">
                <div className="flex gap-4">
                  <h3>{order.id}</h3>
                  <h2 className="font-bold text-red-600"> {order.customer} </h2>
                </div>
                <div className="flex gap-4">
                  <h3> {order.Priority} </h3>
                  <h2> {order.createdAt} </h2>
                </div>
              </div>
            </div>
    );
};

export default Cartticket;