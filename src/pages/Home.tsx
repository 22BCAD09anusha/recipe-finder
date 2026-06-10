import {
useEffect,
useState,
} from "react";

import SearchBar from "../components/SearchBar";

import RecipeCard from "../components/RecipeCard";

import {
searchRecipes,
randomRecipe,
} from "../services/api";

import {
useFavorites,
} from "../hooks/useFavorites";

function Home() {

/* SEARCH */

const [search,setSearch] =
useState("");

/* QUERY */

const [query,setQuery] =
useState("vegetarian");

/* RECIPES */

const [recipes,setRecipes] =
useState<any[]>([]);

/* LOADING */

const [loading,setLoading] =
useState(true);

/* FAVORITES */

const {

saveRecipe,

message,

} = useFavorites();

/* CATEGORIES */

const categories = [

"🥗 Vegetarian",

"🍕 Pizza",

"🍗 Chicken",

"🍝 Pasta",

"🍰 Cake"

];

/* FETCH RECIPES */

useEffect(()=>{

const fetchRecipes =
async()=>{

setLoading(true);

const data =

await searchRecipes(
query
);

setRecipes(
data
);

setLoading(false);

};

fetchRecipes();

},[query]);

/* RANDOM RECIPE */

const surprise =
async()=>{

setLoading(true);

const recipe =

await randomRecipe();

setRecipes(
recipe
);

setLoading(false);

};

return(

<div
style={{
padding:"40px"
}}
>

{/* TOAST */}

{
message && (

<div className="toast">

{message}

</div>

)
}

{/* SEARCH AREA */}

<div className="search-area">

<SearchBar

search={search}

setSearch={setSearch}

/>

<button

className="btn"

onClick={()=>

setQuery(search)

}

>

🔎 Search

</button>

<button

className="btn"

onClick={surprise}

>

🎲 Surprise Me

</button>

</div>

{/* CATEGORY PILLS */}

<div className="pills">

{
categories.map((cat)=>(

<button

key={cat}

className={

query.toLowerCase() ===

cat.split(" ")[1]
.toLowerCase()

? "pill active-pill"

: "pill"

}

onClick={()=>

setQuery(
cat.split(" ")[1]
)

}

>

{cat}

</button>

))
}

</div>

{/* LOADING SKELETON */}

{
loading ? (

<div className="skeleton-grid">

{
[1,2,3,4,5,6].map((item)=>(

<div
key={item}
className="skeleton-card"
>

<div className="skeleton-img"></div>

<div className="skeleton-text"></div>

<div className="skeleton-text short"></div>

</div>

))
}

</div>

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

recipes.map(
(recipe)=>(

<RecipeCard

key={
recipe.idMeal
}

recipe={
recipe
}

onSave={
saveRecipe
}

/>

)

)

}

</div>

)
}

</div>

);

}

export default Home;