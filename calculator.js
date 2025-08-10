// // let box=document.querySelector("#inputBox");
// // let buttons=document.querySelectorAll("button");
// // let string="";

// // let arrayButtons=Array.from(buttons);

// // arrayButtons.forEach((btn)=>{
    
// //     btn.addEventListener("click",(evnt)=>{
// //         let btnValue=evnt.target.innerHTML
// //         if(btnValue==="DEL"){
// //             string=string.substring(0,string.length-1);
// //             box.value=string;
// //         }else if(btnValue==="AC"){
// //             string="";
// //             box.value=string;
// //         }else if(btnValue==="="){
// //             string=eval(string);
// //             box.value=string;
// //         }
// //         else{
// //             string=string+btnValue;
// //             box.value=string;
// //         }

// //     })
// // })


// // we see that we make a calculator by using conditonal statements 
// // now we make same assitive but using functions for every work

let box=document.querySelector("#inputBox");
let buttons=document.querySelectorAll("button");
let string="";

let arrayButtons=Array.from(buttons);

arrayButtons.forEach((btn)=>{
    
    btn.addEventListener("click",(evnt)=>{
        let btnValue=evnt.target.innerHTML
        if(btnValue==="DEL"){
            delteValue();
        }
        else if(btnValue==="AC"){
           clearAll();
        }
        else if(btnValue==="="){
            showResult();
        }
        else{
            string=string+btnValue;
            box.value=string;
        }
    })
});

delteValue=()=>{
    string=string.substring(0,string.length-1);
    box.value=string;
};
clearAll=()=>{
    string="";
    box.value=string;
};
showResult=()=>{
    string=eval(string);
    box.value=string;
}


