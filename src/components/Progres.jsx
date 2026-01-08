import React from 'react';
import Container from './Container';

const Progres = ({  ticketTotal,Resolved}) => {
    return (
       
       
                    <div className="border-2 border-gray-300 p-4 mb-4 rounded-2xl shadow-lg">
     <Container>
           <div className="flex justify-between gap-4">
          <div
            className="h-[200px] w-[45%] mt-5 ml-5 mb-4 bg-[#422AD5] flex flex-col items-center justify-center text-white rounded-lg"
              >
            <h3 className="text-xl mb-2">In-Progress</h3>
            <h1 className="text-4xl font-bold" >{ticketTotal}</h1>
          </div>

          <div
            className="mb-4 h-[200px] w-[45%] mt-5 mr-5 bg-[#02A53B] flex flex-col items-center justify-center text-white rounded-lg"
          >
            <h3 className="text-xl mb-2">Resolved</h3>
            <h1 className="text-4xl font-bold" >{Resolved} </h1>
          </div>
        </div>
        </Container>
        </div>
       
     
    );
};

export default Progres;