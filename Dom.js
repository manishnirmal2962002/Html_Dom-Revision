// let heading = document.getElementById("heading");
// console.dir(heading);    //dir=object hai

// let class = document.getElementsByClassName("head");
// console.dir(class);

// let Paragraph = document.getElementsByTagName("p");
// console.dir(Paragraph );

//----------Query Selector-----------------------------------------------------------------------------

// let first = document.querySelector("p");
// console.dir(first);                        //1st element(count p)

// let allEl = document.querySelectorAll("p");
// console.dir(allEl);          //return the node list number  (multiple types of p)

// //---------Properties(line no 17)------------------------------------------------------------------------------------

// console.dir(document.body.firstChild);    //text

// let fruits = document.querySelector("div");
// console.dir(fruits);

//--------(DOM) Attribute--------------------------------------------------------------------------------------------

// let div = document.querySelector("div");
// console.dir(div);                         //div#box

// let id= div.getAttribute("id");
// console.dir(id);                          //box

//----------get Attribute--------------------------------------------------------------------------

// let para = document.querySelector("p");
// console.log(para.getAttribute("class"));          //class name:para

//------------Start Attribute-----------------------------------------------------------------------
//------------Set Attribute--------------------------------------------------------------------------

// let para = document.querySelector("p");
// console.log(para.setAttribute("class", "newclass"));      //newclass 

//----------Style Attribute---------------------------------------------------------------------------

// let div = document.querySelector("div");
// div.style.backgroundColor = "green";
// div.style.backgroundColor = "purple";
// div.style.fontSize = "30px";
// div.style.visibility ="hidden";        //direct work on the html and css file

//---------Start Insert Element-----------------------------------------------------------------------
//---------node.append Element------------------------------------------------------------------------

let newBtn = document.createElement("Button");
newBtn.innerText = "Click me!";
console.log(newBtn);

// let div = document.querySelector("div");
// div.append(newBtn);

//---------node.Prepend Element------------------------------------------------------------------------

// let div = document.querySelector("div");
// div.prepend(newBtn);

//---------node.before Element------------------------------------------------------------------------

// let div = document.querySelector("div");
// div.before(newBtn);

//---------node.after Element----------------------------------------------------
 
let div = document.querySelector("div");
div.after(newBtn);
//add the access on the paragraph the end a button

let p = document.querySelector("p");
p.after(newBtn);

//Whitout HTMLpage use in a add the new node element by the help of java script

let h1 = document.createElement("h1");
h1.innerHTML=("Hi i am a heading");

document.querySelector("body").prepend(h1);

//-----------Remove Element-------------------------------------------------------------

let para = document.querySelector("p")
   para.remove();

   //delete h1 heading line

   let h1 = document.querySelector("h1")
   h1.remove();








