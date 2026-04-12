import {useEffect,useState} from "react"
import {getFoods} from "../services/foodService"
import FoodCard from "../components/FoodCard"

export default function Menu(){

const [foods,setFoods] = useState([])
const [cart,setCart] = useState([])

useEffect(()=>{

getFoods().then((res)=>{
setFoods(res)
})

},[])

const addToCart = (food)=>{

setCart([...cart,food])

}

return(

<div className="p-6">

<h1 className="text-2xl font-bold mb-6">Menu</h1>

<div className="grid grid-cols-3 gap-6">

{foods.map(food=>(
<FoodCard
key={food.id}
food={food}
addToCart={addToCart}
/>
))}

</div>

</div>

)

}