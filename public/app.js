const fetch_data=()=>{
   fetch("/users")
  .then(res => res.json())
  .then(users => {
    const table = document.getElementById("users-table");
      while (table.rows.length > 1) {
        table.deleteRow(1);
      }
    users.forEach(user => {
      const row = document.createElement("tr");
      const name = document.createElement("td");
      name.textContent = user.name;
      row.appendChild(name);
      const location = document.createElement("td");
      location.textContent = user.location;
      row.appendChild(location);
      table.appendChild(row);
    });
  });

}
 

  fetch_data();


  const post_fun =()=>{
  const namefeild=document.querySelector('input[name="name"]').value;
  const locationfeild = document.querySelector('input[name="location"]').value;

  if(!namefeild || !locationfeild) {
    alert('inputs all values');
    return;
  }
  

fetch("/create-user" , {
  method:'POST',
  headers:{
    'Content-Type':'application/json'
  },
  body:JSON.stringify({name:namefeild , location:locationfeild})
}).then(res=> {
  if(!res.ok) throw new Error(' res error not ok'+res.statusText);

  return res.json();
}).then(user=> {
  alert('Added done', user);
    fetch_data();
}).catch(er=> console.error(er));
  }
document.querySelector('.form').addEventListener('submit',(e)=>{
  e.preventDefault();
  post_fun();

    document.querySelector('input[name="name"]').value='';
 document.querySelector('input[name="location"]').value='';

});
