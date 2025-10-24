import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Cart from "./Cart";
import list from "../../public/list.json";

const Course = () => {
  return (
    <>
      <Navbar />
      <div className="max-w-screen-2xl mx-auto px-4 md:px-20 py-20">
        {/* Heading Section */}
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-4xl font-semibold">
            We are delighted to have you{" "}
            <span className="text-pink-500">here!</span>
          </h1>
          <p className="mt-5 text-gray-600 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Est
            repudiandae aliquam, vero odio quibusdam totam.
          </p>
          <button className="bg-pink-600 py-2 px-6 mt-8 rounded-md text-white hover:bg-slate-600 transition">
            Back
          </button>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {list.map((item) => (
            <Cart key={item.id} item={item} />
          ))}
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Course;
