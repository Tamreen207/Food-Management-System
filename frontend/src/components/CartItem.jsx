export default function CartItem({item,remove}){

return(

<div className="flex justify-between border p-2">

<p>{item.name}</p>

<p>{item.price}</p>

<button onClick={()=>remove(item.id)}>Remove</button>

</div>

)

}