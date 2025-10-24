import React from 'react'
import banner from "/Banner.png";
const Banner = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row  sm:gap-10 my-10">
        <div className="w-full md:w-1/2 md:mt-32 order-2 md:order-1">
          {" "}
          <div className=" space-y-12">
            <h1 className="text-4xl  font-bold">
              Hello, welcomes here to learn somethings{" "}
              <span className="text-pink-500">new everyday!!!</span>
            </h1>
            <p className="text-xl font-bold">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ut quas
              consequuntur eum voluptates excepturi vitae dolorum quam dicta,
              optio iure omnis perferendis vel accusamus et veritatis nostrum
              ullam corporis id.
            </p>
          </div>
          <div className="join mt-10">
            <div className='gap-10'>
              <label className="input validator join-item">
                <svg
                  className="h-[1em] opacity-50"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                >
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <rect width="10" height="16" x="2" y="4" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </g>
                </svg>
                <input type="email" placeholder="Enter Your Email" required />
              </label>
              <div className="validator-hint hidden">
                Enter valid email address
              </div>
              <button className="btn btn-secondary mt-5 bg-red-700 w-100 p-2 border-red-500 mb-5">Send Email</button>
            </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 mt-10 ml-10 order-1">
        <img src={banner} className='w-92 h-50'></img>
        </div>
      </div>
    </>
  );
}

export default Banner