import {useState} from "react"
import CartItem from "../components/CartItem"

export default function Cart(){

const [cart,setCart] = useState([])

const removeItem = (id)=>{
setCart(cart.filter(item=>item.id!==id))
}

return(

<div className="p-6">

<h1 className="text-xl font-bold">Cart</h1>

{cart.map(item=>(
<CartItem
key={item.id}
item={item}
remove={removeItem}
/>
))}

</div>

)

}