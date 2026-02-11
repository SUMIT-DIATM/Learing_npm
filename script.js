/*

fetch('https://jsonplaceholder.typicode.com/todos/1')
  .then(res => res.json())
  .then(data => console.log(data))   //I need to parse the manually inorder to use the data.
  .catch(err => console.log(err));
*/


import axios from 'axios';

axios.get('https://jsonplaceholder.typicode.com/todos/1')
  .then((response)=> {
    console.log(response.data.userId);
   
  })
  .catch(()=>{ 
    console.log("This is error");
  });






  //I can completelty download the file and use axios.min.js
  //these are poluting the global space