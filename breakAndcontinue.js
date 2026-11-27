console.log("---------break------- ");
for(let i=1;i<10;i++)
{
     if(i==5)
     break;
        console.log(i);

}
console.log("---------continue------- ");

for(let i=1;i<10;i++)
{
     if(i==5)
     continue;
        console.log(i);

}

console.log("------------Array subject-------------");

let data=["mango","apple","orange"]; 
console.log("------------using for of-------------");

for(let fruitname of data)
{
    console.log(fruitname);
}
console.log("------------using for each-------------");

data.forEach((fruitname)=>
{
    console.log(fruitname);
}

);
