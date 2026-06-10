import {
useLocation
}

from
"react-router-dom";

function RecipeDetails(){

const{
state
}

=
useLocation();

if(
!state
){

return(
<h2>
No recipe found
</h2>
);

}

const steps=

state
.strInstructions

?.split(".")

.filter(

(
step:string
)=>

step.trim()

);

return(

<div

style={{

padding:
"50px",

maxWidth:
"1000px",

margin:
"auto",

}}

>

<div

style={{

background:
"white",

borderRadius:
"25px",

overflow:
"hidden",

boxShadow:
"0 10px 30px rgba(0,0,0,.1)",

}}

>

<img

src={
state.strMealThumb
}

style={{

width:
"100%",

objectFit:
"cover",

}}

/>

<div

style={{

padding:
"40px",

}}

>

<h1

style={{

fontSize:
"42px",

fontFamily:
"Georgia",

}}

>

🍽

{
state.strMeal
}

</h1>

<div

style={{

display:
"flex",

gap:
"15px",

marginBottom:
"30px",

}}

>

<div
className="btn"
>

🥗

{
state.strCategory
}

</div>

<div
className="btn"
>

🌍

{
state.strArea
}

</div>

</div>

<h2>

🥕 Ingredients

</h2>

<div

style={{

display:
"grid",

gap:
"10px",

marginBottom:
"40px",

}}

>

{

Array.from({
length:20
})

.map(

(
_,
i
)=>{

const item=

state[
`strIngredient${i+1}`
];

if(
!item
)

return null;

return(

<div
key={i}
>

🧂

{item}

</div>

);

}

)

}

</div>

<h2>

👨‍🍳 Instructions

</h2>

<div

style={{

display:
"flex",

flexDirection:
"column",

gap:
"20px",

}}

>

{

steps.map(

(
step:string,
index:number
)=>(

<div

key={
index
}

style={{

background:
"#f8f8f8",

padding:
"20px",

borderRadius:
"20px",

fontFamily:
"cursive",

lineHeight:
"1.8",

}}

>

<h3>

⭐ Step

{
index+1
}

</h3>

{step}

</div>

)

)

}

</div>

</div>

</div>

</div>

);

}

export default RecipeDetails;