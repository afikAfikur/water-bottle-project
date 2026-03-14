import { useState } from "react";
import "./bottle.css";
const Bottle = ({ data,handlecart }) => {

  const [initial,setInitial]=useState(data.stock)
  const handlbuy=()=>{
    setInitial(initial-1);
    handlecart(data.id,data.img);
  }
  return (
    <div className="card">
      <img className="img" src={data.img} alt="" />
      <h2>{data.name}</h2>
      <h3>Price:{data.price}</h3>
      <h3>Available:{initial>=0?initial:0}</h3>
      <button onClick={handlbuy} className="btn">Buy Now</button>
    </div>
  );
};
export default Bottle;
