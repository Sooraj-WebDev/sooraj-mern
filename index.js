const express =require('express')
const app =express()
const port = 3000

app.use(express.json())

let Accessories = [
  {
    "id": "P001",
    "name": "The King (Limited Edition)",
    "inspiration": "Top Notes",
    "category": "Best Seller",
    "price_range": "Rs.1,890 – Rs.5,990"
  },
  {
    "id": "P002",
    "name": "The Queen",
    "inspiration": "Original",
    "category": "Best Seller",
    "price_range": "Rs.1,390 – Rs.3,790"
  },
  {
    "id": "P003",
    "name": "Rose Vault",
    "inspiration": "Gucci Flora",
    "category": "Best Seller",
    "price_range": "Rs.1,390 – Rs.3,790"
  },
  {
    "id": "P004",
    "name": "The Harmony",
    "inspiration": "Sauvage Dior",
    "category": "Best Seller",
    "price_range": "Rs.1,390 – Rs.3,990"
  },
  {
    "id": "P005",
    "name": "Leonardo",
    "inspiration": "YSL Y",
    "category": "New Arrival",
    "price_range": "Rs.1,490 – Rs.2,390"
  },
  {
    "id": "P006",
    "name": "Forbidden City",
    "inspiration": "Office For Men",
    "category": "New Arrival",
    "price_range": "Rs.1,790 – Rs.4,990"
  },
  {
    "id": "P007",
    "name": "Monaco",
    "inspiration": "Imperial Valley",
    "category": "New Arrival",
    "price_range": "Rs.1,990 – Rs.3,990"
  },
  {
    "id": "P008",
    "name": "Lisbon",
    "inspiration": "Good Girl",
    "category": "New Arrival",
    "price_range": "Rs.1,490 – Rs.2,490"
  },
  {
    "id": "P009",
    "name": "Elara",
    "inspiration": "YSL Libre",
    "category": "New Arrival",
    "price_range": "Rs.1,390 – Rs.2,390"
  },
  {
    "id": "P010",
    "name": "Vanilla Dreams",
    "inspiration": "Dessert Series",
    "category": "Dessert Perfume",
    "price_range": "Rs.2,990"
  },
  {
    "id": "P011",
    "name": "Strawberry Cheese Cake",
    "inspiration": "Dessert Series",
    "category": "Dessert Perfume",
    "price_range": "Rs.2,990"
  },
  {
    "id": "P012",
    "name": "Eclair Affair",
    "inspiration": "Dessert Series",
    "category": "Dessert Perfume",
    "price_range": "Rs.2,990"
  },
  {
    "id": "P013",
    "name": "Pistachio Treats",
    "inspiration": "Dessert Series",
    "category": "Dessert Perfume",
    "price_range": "Rs.2,990"
  },
  {
    "id": "P014",
    "name": "Ocean Floor",
    "inspiration": "Bleu De Chanel",
    "category": "Men’s Perfume",
    "price_range": "Varies"
  },
  {
    "id": "P015",
    "name": "Cuban Cocktail",
    "inspiration": "Aventus",
    "category": "Men’s Perfume",
    "price_range": "Varies"
  },
  {
    "id": "P016",
    "name": "Soul Inside",
    "inspiration": "Versace Eros",
    "category": "Men’s Perfume",
    "price_range": "Varies"
  },
  {
    "id": "P017",
    "name": "Door to Hell",
    "inspiration": "Sauvage Elixir",
    "category": "Men’s Perfume",
    "price_range": "Varies"
  },
  {
    "id": "P018",
    "name": "Marilyn Monroe",
    "inspiration": "Chanel Coco Mademoiselle",
    "category": "Women’s Perfume",
    "price_range": "Varies"
  },
  {
    "id": "P019",
    "name": "Beach View",
    "inspiration": "Versace Bright Crystal",
    "category": "Women’s Perfume",
    "price_range": "Varies"
  },
  {
    "id": "P020",
    "name": "Hug of Jasmine",
    "inspiration": "Baccarat Rouge 540",
    "category": "Women’s Perfume",
    "price_range": "Varies"
  }
];

app.get('/get' , (req,res) =>{
res.json({Message:"data get succuessfully " ,data:Accessories});
});

app.post('/post', (req,res)=>{
console.log(req.body);
Accessories.push(req.body);
res.json({Message:"post created",data:Accessories});
});

app.put('/put/:id',(req,res)=>{
    console.log(req.params.id)
let user = Accessories.find((e)=>e.id == req.params.id)
if(!user)
{
    res.status(404).json({Message:"User not found"});
}
else{
    user.name=req.body.name
    res.json({ Message:"Update Succuessfully Update" ,Data:Accessories})
}
});

app.delete('delete'/':id' ,(req,res)=>{
    console.log(req.params.id)
let user = Accessories.filter((e)=>e.id != req.params.id)
if(!user)
{
    res.status(404).json({Message:"User not found"});
}
else{
    Accessories=user
    res.json({ Message:"Update Succuessfully Update" ,Data:Accessories})
}
});


app.listen(port, ()=> {
console.log("Server is running" , port)
});
