import { useFavorites }
from "../hooks/useFavorites";

function Favorites() {

const {

favorites,

removeRecipe,

rateRecipe,

message

} = useFavorites();

return(

<div style={{padding:"40px"}}>

<h1
style={{
marginBottom:"30px"
}}
>
❤️ Favorite Recipes
</h1>

{
message && (

<div className="toast">
{message}
</div>

)
}

{
favorites.length === 0 ? (

<p>No favorites saved</p>

) : (

<div
style={{
display:"grid",

gridTemplateColumns:
"repeat(auto-fit,minmax(320px,1fr))",

gap:"30px",
}}
>

{
favorites.map(
(recipe:any)=>(

<div
key={recipe.idMeal}
className="card"
>

<img
src={recipe.strMealThumb}
alt={recipe.strMeal}
/>

<div className="content">

<h3>
{recipe.strMeal}
</h3>

{/* STARS */}

<div className="stars">

{
[1,2,3,4,5].map((star)=>(

<span
key={star}

onClick={()=>

rateRecipe(
recipe.idMeal,
star
)

}

>

{
star <= recipe.rating

? "⭐"

: "☆"

}

</span>

))
}

</div>

<div className="actions">

<button
className="btn"
onClick={()=>

removeRecipe(
recipe.idMeal
)

}
>
🗑 Remove
</button>

</div>

</div>

</div>

)
)

}

</div>

)

}

</div>

);

}

export default Favorites;