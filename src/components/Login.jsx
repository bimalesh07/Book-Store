 import React from 'react'
import { Link } from 'react-router-dom';
import { useForm } from "react-hook-form";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },

  } = useForm();
  const onSubmit = (data) => console.log(data);
  return (
    <dialog id="my_modal_3" className="modal">
      <div className="modal-box">
        <form onSubmit={handleSubmit(onSubmit)} method="dialog">
          {/* if there is a button in form, it will close the modal */}
          <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">
            ✕
          </button>
          <h3 className="font-bold text-lg">Login</h3>
          <div className=" mt-4 space-y-2">
            <span>Email</span>
            <br />
            <input
              className="w-80 px-3 border rounded-md outline-none"
              type="Email"
              placeholder="Enter Your Email"
              {...register("email", { required: true })}
            />
            {errors.email && (
              <span className="text-sm text-red-500">
                This Felid is Required
              </span>
            )}
          </div>
          <div className=" mt-4 space-y-2">
            <span>Password</span>
            <br />
            <input
              className="w-80 px-3 border rounded-md outline-none"
              type="password"
              placeholder="Enter Your Passwords"
              {...register("password", { required: true })}
            />
          </div>
          {errors.email && (
            <span className="text-sm text-red-500">This Felid is Required</span>
          )}
          <div className="flex">
            <button className="p-1 bg-pink-500 rounded-sm mt-5 mx-40 hover:bg-red-800">
              Login
            </button>
            <p className="">
              Not Register?
              <Link
                to={"/signup"}
                className="text-red-1000 hover:bg-pink-700 underline  text-red-500"
              >
                SignUp
              </Link>
              {""}
            </p>
          </div>
        </form>
      </div>
    </dialog>
  );
}

export default Login