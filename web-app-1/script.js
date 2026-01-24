const products=[
{
        name:"Product1",
        description:"This is product 1",
        price:1000,
        imgUrl:"https://picsum.photos/id/26/200/200"
    },
    {
        name:"Product2",
        description:"This is product 2",
        price:2000,
        imgUrl:"https://picsum.photos/id/299/200/200"
    },
    {
        name:"Product3",
        description:"This is product 3",
        price:3000,
        imgUrl:"https://picsum.photos/id/24/200/200"
    },
    {
        name:"Product4",
        description:"This is product 4",
        price:4000,
        imgUrl:"https://picsum.photos/id/30/200/200"
    },
    {
        name:"Product5",
        description:"This is product 5",
        price:5000,
        imgUrl:"https://picsum.photos/id/35/200/200"
    },
];


function showProducts(){
    let str=`<div class="row">`;
    products.map(e=>{
        str = str + `
        <div>
        <img src=${e.imgUrl}/>
        <h3>${e.name}</h3>
        <p>${e.description}</p>
        <p>${e.price}</p>
        </div>
        `
    })
    str=str+`</div>`;
    root.innerHTML=str;
}