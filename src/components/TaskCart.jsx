import React from 'react';

const TaskCart = ({order, handleTask}) => {
    return (
        <div className=' bg-white rounded-xl shadow-md p-2 max-w-sm mx-auto'>
            <h2 className='font-bold '> {order.title}</h2>
             <p className='mb-2'> {order.description}</p>
            <button onClick={() => handleTask(order)}
            className='bg-[#02A53B] w-full font-semibold py-2 rounded-xl text-white '>Completed</button>
        </div>
    );
};

export default TaskCart;
