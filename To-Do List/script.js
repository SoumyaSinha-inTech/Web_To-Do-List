const task = document.getElementById("holder");
const taskList = document.getElementById("task-list")
function addTask(){
   if(task.value===''){
    alert("Enter your Task!");
   } else {
     let li=document.createElement("li"); //Created an element in HTML Document
     li.innerHTML=task.value;             //element ka innerHTML designate kiya
     taskList.appendChild(li);            //jis list mein dalna tha usme append krke daal diya

     let span=document.createElement("span");
     span.innerHTML="\u00d7";
     li.appendChild(span);

    span.addEventListener("click",function(){ 
    li.remove();                            // task remove krne mein helped
    })

    li.addEventListener("click",function(){
        li.classList.toggle("checked");     //class add kra for styling
    })
   }
   task.value="";
}

