import { use, useEffect, useState } from "react"
import crossIcon from '../../assets/icons8-cross-50.png';
import './bottle.css'
import {addItemCart,getCart,removingItem} from '../local.js'
import Bottle from "./bottle"
const Bottles=({value})=>{
const data=use(value)
const [cart,setCart]=useState([])
const handlecart=(id,img)=>{
    setCart([...cart,img])
    // localStorage.setItem('cart',id)
    addItemCart(id)
    
}

useEffect(()=>{
    const fromstored=[]
    const storedCart=getCart();
    storedCart.forEach((el) => {
       const product=data.find((item)=>item.id==el)
       if(product){
        
        fromstored.push(product)
        
       }
    }
);

const pics=fromstored.map((el)=>el.img)
setCart(pics)
},[data])


const handleremove=(el)=>{
    const remaing=cart.filter((item)=>item!=el);
    setCart(remaing)
    const idHere=data.find((item)=>item.img==el)
    removingItem(idHere.id)
}
return(
    <div>
        <h3>Bottles :{data.length}</h3>
        <h3>cart:<ol className="flexingli">{
            
            cart.map((el)=>{
                return <li className="imgcart"><img  src={el} alt="" /> <button onClick={()=>handleremove(el)} className="crossbtn"><img className="cross" src={crossIcon} alt="" /></button></li>
            })}
            </ol></h3>
        <div className="griding">

        {data.map((el)=>{
            return <Bottle handlecart={handlecart} key={el.id} data={el}></Bottle>
        })}
        </div>
    </div>
)
}
export default Bottles