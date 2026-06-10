const SEARCH_URL =
  "https://www.themealdb.com/api/json/v1/1/search.php?s=";

const RANDOM_URL =
  "https://www.themealdb.com/api/json/v1/1/random.php";

export const searchRecipes =
async (
query:string
)=>{

const response=
await fetch(
`${SEARCH_URL}${query}`
);

const data=
await response.json();

return data.meals||[];

};

export const randomRecipe =
async()=>{

const response=
await fetch(
RANDOM_URL
);

const data=
await response.json();

return data.meals;

};