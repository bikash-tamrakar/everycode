// test.js

let data = [
  { id: 1, name: "Ram", grade: 10, house: "Green" },
  { id: 2, name: "Sita", grade: 9, house: "Red" },
  { id: 3, name: "Arjun", grade: 11, house: "Blue" },
  { id: 4, name: "Priya", grade: 10, house: "Yellow" },
  { id: 5, name: "Vikram", grade: 8, house: "Green" },
  { id: 6, name: "Anjali", grade: 12, house: "Red" },
  { id: 7, name: "Karan", grade: 9, house: "Blue" },
  { id: 8, name: "Riya", grade: 11, house: "Yellow" },
  { id: 9, name: "Aman", grade: 10, house: "Green" },
  { id: 10, name: "Neha", grade: 8, house: "Red" },
  { id: 11, name: "Rohan", grade: 12, house: "Blue" },
  { id: 12, name: "Meera", grade: 9, house: "Yellow" },
  { id: 13, name: "Laksh", grade: 11, house: "Green" },
  { id: 14, name: "Tara", grade: 10, house: "Red" },
  { id: 15, name: "Aditya", grade: 8, house: "Blue" },
  { id: 16, name: "Sneha", grade: 12, house: "Yellow" },
  { id: 17, name: "Ravi", grade: 9, house: "Green" },
  { id: 18, name: "Isha", grade: 10, house: "Red" },
  { id: 19, name: "Kabir", grade: 11, house: "Blue" },
  { id: 20, name: "Pooja", grade: 8, house: "Yellow" },
  { id: 21, name: "Manish", grade: 12, house: "Green" },
  { id: 22, name: "Divya", grade: 9, house: "Red" },
  { id: 23, name: "Nikhil", grade: 10, house: "Blue" },
  { id: 24, name: "Shruti", grade: 11, house: "Yellow" },
  { id: 25, name: "Harsh", grade: 8, house: "Green" },
];

const tablebody=document.getElementById("datatable")
function rendertable(){
  tablebody.innerHTML="",
 data.map((d,i)=>
{
     tablebody.innerHTML+=(`
      <tr>
     <td scope="row">${i+1}</td>
           <td>${d.id}</td>
                  <td>${d.name}</td>
      <td>${d.grade}</td>
      <td>${d.house}</td>
      <td><button class="btn btn-danger" onclick="deletedata(${d.id})">delete</button></td>
      </tr>
      `)
   
}) 
}
// data.map((d,i)=>
// {
//      tablebody.innerHTML+=(`
//       <tr>
//      <th scope="row">${i+1}</th>
//            <td>${d.id}</td>
//                   <td>${d.name}</td>
//       <td>${d.grade}</td>
//       <td>${d.house}</td>
//       <td><button class="btn btn-danger" onclick="deletedata(${d.id})">delete</button></td>
//       `)
   
// })
function deletedata(id){
  // console.log(id)
  data=data.filter((d)=>d.id !=id)
  console.log(data)
rendertable();
}
 rendertable();
 function adddata(){
  // let input=document.getElementById("inputdata")
  // const value=input.value
  // // console.log(input)
  // data.push(value)
  // input.value=""
  // rendertable();
   const name = document.getElementById("name").value
    const grade = document.getElementById("name").value
     const house= document.getElementById("name").value
 }

 const newEntry = {
    id: data.length ? data[data.length - 1].id + 1 : 1,
    name: name,
    grade: grade,
    house: house
  };


  data.push(newentry);
 document.getElementById("name").value="";
 document.getElementById("name").value="";
  document.getElementById("name").value="";