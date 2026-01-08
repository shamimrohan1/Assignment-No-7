import React from 'react';
import Container from './Container';

const Footer = () => {
    return (
        <div>
    <footer className="bg-black text-white p-3 ">
            {/* <div class="mt-5">  */}
            {/* parent div */}
       <Container>
         <div className=' flex flex-col md:flex-row flex-wrap justify-between gap-4'>

            <div className=" ml-5 mt-5 ">
    <h1 className="text-lg font-bold mb-4">CS — Ticket System</h1>
    <p className="!font-normal leading-relaxed mt-4">Lorem Ipsum is simply dummy text of the <br/>
       printing and typesetting industry. Lorem <br/>
       Ipsum has been the industry's standard <br/>
       dummy text ever since the 1500s, when an <br/>
       unknown printer took a galley of type and <br/>
       scrambled it to make a type specimen book.</p>
    </div>


    <div className="mt-5">
      <h3 className="mb-4">Company</h3>
      <ul className="space-y-1 text-sm font-normal mb-5 ">
                       
                        <li >About Us</li>
                        <li >Our Mission</li>
                        <li >Contact Saled</li>
                     </ul>
                     
    </div>

    <div className="mt-5">
      <h1 className="mb-4" >Services</h1>
      <ul>
         <li>products & Services</li>
         <li>Customer Stories</li>
         <li> Donwload </li>
      </ul>
    </div>
              <div className="mt-5 ">
               <h1 className="mb-4">Social Links</h1>
                        <ul>
                        <li><i className="fa-solid fa-x"></i> @cs-Ticket System</li>
                        <li><i className="fa-brands fa-instagram">@cs-Ticket System</i></li>
                        <li><i className="fa-brands fa-facebook"></i>@CS — Ticket System</li>
                        <li><i className="fa-brands fa-meta"></i>support@cst.com</li>
                        </ul>
              </div>
        </div>
       </Container>
        </footer>


        </div>
    );
};

export default Footer;