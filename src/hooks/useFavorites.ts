import { useState } from "react";

export function useFavorites() {

const [favorites,setFavorites] = useState<any[]>(

JSON.parse(
localStorage.getItem("favorites") || "[]"
)

);

const [message,setMessage] = useState("");

/* SAVE */

const saveRecipe = (recipe:any)=>{

const exists = favorites.find(

(item)=>
item.idMeal === recipe.idMeal

);

if(exists){

setMessage(
"Already saved ❤️"
);

setTimeout(()=>{
setMessage("");
},2000);

return;

}

/* ADD DEFAULT RATING */

const updated = [

...favorites,

{
...recipe,
rating:0
}

];

setFavorites(updated);

localStorage.setItem(
"favorites",
JSON.stringify(updated)
);

setMessage(
"❤️ Added to Favorites"
);

setTimeout(()=>{
setMessage("");
},2000);

};

/* REMOVE */

const removeRecipe = (id:string)=>{

const updated = favorites.filter(

(recipe:any)=>
recipe.idMeal !== id

);

setFavorites(updated);

localStorage.setItem(
"favorites",
JSON.stringify(updated)
);

setMessage(
"🗑 Removed from Favorites"
);

setTimeout(()=>{
setMessage("");
},2000);

};

/* RATING */

const rateRecipe = (

id:string,
rating:number

)=>{

const updated = favorites.map(

(recipe:any)=>

recipe.idMeal === id

? {
...recipe,
rating
}

: recipe

);

setFavorites(updated);

localStorage.setItem(
"favorites",
JSON.stringify(updated)
);

};

return{

favorites,

saveRecipe,

removeRecipe,

rateRecipe,

message

};

}