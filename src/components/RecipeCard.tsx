import {
useNavigate
}
from
"react-router-dom";

type Props={
recipe:any;
onSave:
(recipe:any)=>void;
};

function RecipeCard({
recipe,
onSave
}:Props){

const navigate=
useNavigate();

return(

<div className="flip-card">

<div className="flip-inner">

<div className="front">

<img
src={recipe.strMealThumb}

style={{
width:"100%",
height:"100%",
objectFit:"cover"
}}
/>

<div
style={{
position:"absolute",

bottom:0,

width:"100%",

padding:"26px",

background:
"linear-gradient(transparent,rgba(0,0,0,.75))",

color:"white",
}}
>

<h2>

{recipe.strMeal}

</h2>

</div>

</div>

<div className="back">

<div className="glass">

<div
style={{
fontSize:"28px",
marginBottom:"12px"
}}
>

🍽

</div>

<h2>

{recipe.strMeal}

</h2>

<p
style={{
opacity:.9,

marginBottom:
"30px"
}}
>

Discover ingredients
and instructions

</p>

<div
style={{
display:"flex",

flexDirection:
"column",

gap:"14px"
}}
>

<button

className="btn"

style={{
background:
"#D4A017",

color:
"#2B1D00"
}}

onClick={()=>

navigate(
"/details",
{
state:
recipe
}
)

}

>

👀 View Recipe

</button>

<button

className="btn"

style={{
background:
"#B8860B",

color:
"white"
}}

onClick={()=>

onSave(
recipe
)

}

>

❤️ Save

</button>

</div>

</div>

</div>

</div>

</div>

);

}

export default RecipeCard;