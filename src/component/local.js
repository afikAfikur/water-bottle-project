
const getCart=()=>{
    const storedCart=localStorage.getItem('cart');
    if(storedCart){
        const stored=JSON.parse(storedCart)
        return stored;
    }
    return []
}

const addItemCart=(id)=>{
    const cart=getCart();
    const newCart=[...cart,id];
    saveCart(newCart)
}
const removingItem=(id)=>{
const storedCart=getCart();
const remaningnCart=storedCart.filter((el)=>el!=id);
saveCart(remaningnCart)
}
const saveCart=(value)=>{
    const converted=JSON.stringify(value);
    localStorage.setItem('cart',converted)
}
export {getCart,addItemCart,removingItem}
