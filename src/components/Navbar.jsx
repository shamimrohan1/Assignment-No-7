import React from 'react';
import Container from './Container';

const Navbar = () => {
    return (
        <div>
      
        <div className="min-h-[60px] border-b border-gray-400 flex items-center">
      
    <Container>
     <div className="flex justify-between items-center">
        <div className="inline-flex items-center font-bold">
          <h1 className="font-bold text-xl">CS- Ticket System</h1>
        </div>


        <div className="flex items-center gap-5">
          <h3>Home</h3>
          <h3>FAQ</h3>
          <h3>Changelog</h3>
          <h3>Blog</h3>
          <h3>Download</h3>
          <h3>Contact</h3>
          <button className='bg-[#422AD5] text-purple-500 px-3 py-1    font-semibold text-lg'>+Primary</button>
        </div>
    </div>
    </Container>
      </div>
     
    
        </div>
    );
};

export default Navbar;