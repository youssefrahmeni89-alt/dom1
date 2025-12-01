const result = document.querySelector(".item");
console.log(result.textContent);

const items = document.querySelectorAll(".item");
  console.log("item",items);

  console.log ("items:",document.querySelectorAll("li"));

  document.querySelector("#title");
  const Content = document.getElementById("content");

  const width = "100px";
    const height = "100px"; 

    Content.innerHTML =` <h2>this is inside the content</h2>,
                          <p>this is a paraghraph</p>,
                           <img width = ${width} hight = ${height} src="./fire.jpg" alt="image">`;
   const h2 = document.createElement("h2");//<h2></h2>
   h2.textContent = "dynamic content";  //<h2>dynamic content</h2>

   //document.body.appendChild(h2);  
   
   Content.appendChild(h2);