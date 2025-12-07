let tasks=[

]

function addtask(){
    const inputtask=document.getElementById("taskinput")
        const inputtext=inputtask.value
        // console.log(inputtext)
        if (inputtext==""){
            alert("plese enter any task")
            return;
        }
tasks.push({
    id:Date.now(),
    taskname:inputtext
})
inputtask.value=""
rendertable()
        
}

const tablebody=document.getElementById("tasklist")
function rendertable(){
  tablebody.innerHTML="",
 tasks.map((d,i)=>
{
     tablebody.innerHTML+=(`
      <tr>
     <td scope="row">${i+1}</td>
                  <td>${d.taskname}</td>
      <td><button class="btn btn-danger" onclick="deletedata(${d.id})">delete</button></td>
      </tr>
      `)
   
}) 
}

function deletedata(id){
  // console.log(id)
  tasks=tasks.filter((d)=>d.id !=id)
  console.log(tasks)
rendertable();
}
 rendertable();

 



