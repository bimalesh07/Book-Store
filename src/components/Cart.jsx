import React from 'react'
const Cart = ({item}) => {

  return (
    <div className="">
      <div className="card bg-base-100 w-96 shadow-xl mt-10 ml-10 hover:scale-105 duration-200">
        <figure>
          <img src={item.images} alt="Book" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {item.name}
            <div className="badge badge-secondary">{item.category}</div>
          </h2>
          <p>{item.title}</p>
          <div className="card-actions justify-between">
            <div className="badge badge-outline">${item.price}</div>
            <div className="badge badge-outline">Buy Product</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart