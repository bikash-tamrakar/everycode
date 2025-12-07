import Test from "./Test"


const App=()=>{

  const students=  [
  { "id": 1,  "name": "Alice Johnson",      "grade": "A",  "address": "123 Maple St" },
  { "id": 2,  "name": "Brian Smith",        "grade": "B",  "address": "45 Oak Ave" },
  { "id": 3,  "name": "Cynthia Lee",        "grade": "A-", "address": "78 Pine Rd" },
  { "id": 4,  "name": "David Martinez",     "grade": "C+", "address": "90 Cedar Ln" },
  { "id": 5,  "name": "Emma Brown",         "grade": "B+", "address": "56 Birch St" },
  { "id": 6,  "name": "Frank Wilson",       "grade": "A",  "address": "101 Spruce Dr" },
  { "id": 7,  "name": "Grace Kim",          "grade": "B",  "address": "12 Walnut Ct" },
  { "id": 8,  "name": "Henry Turner",       "grade": "C",  "address": "33 Poplar Blvd" },
  { "id": 9,  "name": "Isabella Davis",     "grade": "A+", "address": "88 Elm St" },
  { "id": 10, "name": "Jack Miller",        "grade": "B-", "address": "67 Cypress Way" },
 
]



  
const testy="i am from app"

    


    return(

           <>

<table>
<thead>
<tr>
      <th>id</th>
        <th>name</th>
          <th>grade</th>
            <th>address</th>
</thead>
<tbody>
           {

            students && students.length>0 &&
            students.map((d,i)=>(

            <tr key={i}> 
<td >{d.id}</td>
    <td>{d.name}</td>

    <td>{d.grade}</td>
    <td>{d.address}</td>
            </tr>

            )
            
            )
           }
</tbody>
           </table>

           <Test data={testy}/>
        </>
    )
}

export default App