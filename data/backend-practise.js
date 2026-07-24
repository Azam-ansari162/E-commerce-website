// to send an http message

// XMLHttpRequest creates a new HTTP message to send to the backend
const xhr=new XMLHttpRequest();

// addEventListener -> this method waits for an event and then it can run a function
// it takes two para ('event','function')
// 'load' means the response has loaded
// function runs after the response is loaded

xhr.addEventListener('load',()=>{
    console.log(xhr.response);

});
// to setup the request
// .open('type of message','where to send this http message')
// 'GET' = get some info from the backend
xhr.open('GET','https://supersimplebackend.dev');

// to send the message
xhr.send();