var MyCards = [{
    "Image" : "dora.png",
    "Price" : 1000,
    "Name" : "Dora"
},
{
    "Image" : "barbie.jpg",
    "Price" : 1200,
    "Name" : "Barbie"
},
{
    "Image" : "nemo.jpg",
    "Price" : 1300,
    "Name" : "Nemo"
},
{
    "Image" : "tom.jpg",
    "Price" : 1400,
    "Name" : "Tom"
},
{
    "Image" : "jerry.png",
    "Price" : 1500,
    "Name" : "Jerry"
},
{
    "Image" : "sinchan.jpg",
    "Price" : 1600,
    "Name" : "Sinchan"
},
{
    "Image" : "doaremon.jpg",
    "Price" : 1700,
    "Name" : "Doraemon"
},
{
    "Image" : "rabbit.jpg",
    "Price" : 1800,
    "Name" : "Rabbit"
},
{
    "Image" : "good.jpg",
    "Price" : 1900,
    "Name" : "Dianosaur"
},
{
    "Image" : "zoo.jpg",
    "Price" : 2000,
    "Name" : "zootopia"
}]



var Cards = MyCards.map((ele)=>{
    return(
        `<div class="card">
                <div class="image-section">
                    <img src="${ele.Image}" />
                </div>
                <div class="info-section">
                    <div class="price-section">Price : ${ele.Price}</div>
                    <div class="brand-section">Name : ${ele.Name}</div>
                    <button onclick="msg()">Click Here</button>
                </div>
            </div>`
    )
    
})

console.log(Cards);
Cards = Cards.join(" ")
var cardParent = document.getElementsByClassName("card-container")[0];
cardParent.innerHTML = Cards;