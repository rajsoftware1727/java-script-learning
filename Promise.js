let tatkakBook=new Promise((resolve,reject)=>
{
    let bookingstatus=true;
    if(bookingstatus)
        resolve(850)
    else
        reject()
});

tatkakBook.then(success=(amt)=>console.log("Transfer the amount"+amt))
.catch(failure=()=>console.log("booking failed so book bus"))

