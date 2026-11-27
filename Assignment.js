let a1=[{ name: "Anu", marks: 75 },{ name: "Rahul", marks: 42 },
{ name: "Meena", marks: 68 }, { name: "Arun", marks: 35 }];
//calculateResult()

 function calculateResult()
 {
    for(let data of a1)
{
    if(data.marks<50)
    {
        console.log(data.name+"_Fail");
    }
    else{
        console.log(data.name+"_Pass");
    }
}
 }

 //displayResult()

 let display_Result=()=>
 {
     calculateResult();
  }

 display_Result();