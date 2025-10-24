import React from "react";
import { Link } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";


const Signup = () => {
    const {
      register,
      handleSubmit,
      formState: { errors },
  
    } = useForm();
    const onSubmit = (data) => console.log(data);
  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="p-6 bg-white rounded-lg shadow-md w-80">
        <h3 className="font-bold text-2xl text-center mb-4">Sign Up</h3>

        <div className="space-y-3">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label className="block mb-1 text-sm font-medium">Name</label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-3 py-2 border rounded-md outline-none"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 border rounded-md outline-none"
                {...register("email", { required: true })}
              />
            </div>
            {errors.email && (
              <span className="text-sm text-red-500">
                This Felid is Required
              </span>
            )}

            <div>
              <label className="block mb-1 text-sm font-medium">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-3 py-2 border rounded-md outline-none"
                {...register("password", { required: true })}
              />
            </div>
            {errors.email && (
              <span className="text-sm text-red-500">
                This Felid is Required
              </span>
            )}
              <button className="w-full bg-pink-500 text-white py-2 rounded-md mt-5 hover:bg-pink-600 transition">
          Sign Up
        </button>
          </form>
        </div>

      

        <p className="text-center text-sm mt-3">
          Already registered?{" "}
          <Link
            to="/login"
            className="text-pink-500 underline hover:text-pink-700"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
