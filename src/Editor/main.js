
import { convertToHTML } from "./html_converter.js";

var editorData = document.getElementById("main-editor"); 
var SaveButton = document.getElementById("save");


editorData.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
       var htmlContent = convertToHTML(editorData.innerText);
    console.log(htmlContent);
    editorData.innerHTML = htmlContent;
    }
}); 

