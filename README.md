 # NPM 
# Nodejs allows javascript to run in the computer, javascript was not meant to do those task until node js came in 2009
node is just an enginee running java script code 

## Node.js fundamentals (NPM,modules and script):
- NPM:Node Package Manager, is bulit in tool for installing, managing, and sharing code pacakages., just like an app store for js: search,
install, update with one command. There is nodejs running all codes and there's another program built upon nodejs that is called NPM, the idea of 
## Node Pacakage Manager;
- Node = An enginee running javascript.
- pacakage = A pacakage can be a reuseable piece of codes.
- Manager = That manages what is within it.
building ApIs requires codes that has been written, tested and working, codes are not going to be developed or written from scratch but 
we will depend on using pacakages,some reuseable codes libiraries, there is a system that manage all this where all this pacakageare managed
and can be easily installed and use on projects.

## core commands:this are command use to start a nodejs project and to install NPM pacakages.
- npm int -y:                 # sets up project
- npm install express         # install locally (adds to node_modules/) use is locally in your projects.
- npm install -g nodemon      # Global install (useable anywhere in other projects)
- npm list                    # Shows installed pacakages

## what is npm init -y ? create a package file that contains:
- Project name and version
- Dependencies (external packages)
- scripts (commands to run your app)
- Metadata(author, license, e.t.c)
## How to get on with NPM
- create a javascript folder 
- Name the folder, very easily to name it after it conventional name, (i.e Index.js and Server.js this name serves different purposes)
- Then open your teminal
- The first thing to do when starting a nodejs project using NPM for the very firsttime:
- Insal NPM, you can install from terminal or powershell, using core commands.
- From VS terminal: Node intall NPM
- from powershell: 
- check for (npm -v) on either VS terminal or powershell, the version will appear which shows that the NPM is successfully installed 
- Then create nodejs project using npm init -y
- A file will automatically create named pacakage.json which is called manifest file, which contains all details about your project
## Understanding Modules 
modules is the the process in which code are splitted into reuseable chunks to avoid spagetti code 
- Breaking codes into reuseable chunks simply means splitting codes into sections to make it neat and accessible, think of application like google and co., code consist of millions line,imagine the code in single file, that would be too much unable to access easily.Reasons modules are created,code be in different file import them to use.
- Spagetti code are code just combined together without a clean arrangement, just a file.
- Node secret sauce: commonjs system (required/export)
## Types of Modules:
- Built-in: No installation needed (modules installation not needed just import it) (e.g., FS for files, path for URLs).
- User-defined: Your own files.(write your modules)
- Third-party: From NPM, download it using NPM install (e.g., Express).
- ES6 module is an improved version in javascrip, the syntax in modern node: import/export (enable with "type": "module" in package.json)
 ## different between commomJS and ES6
## // math.js is a file that will be exported to server.js, this is the illustration about modules.

function add(a,b) {
   if (typeof a !== 'number'||typeof b !== 'number') {
        throw new Error('input must be  numbers!');
    }
   return a + b;
}

function subtraction(a,b){
   return a-b;
}

module.exports = {add, subtraction};


//ES6 module

export function add(a,b){
   if(typeof a !== 'number'|| typeof b !== 'number'){
      throw new Error('input must be numbers!');
   }
   return a+b;
}


 ## // The math.js file will be imported here, like we will call math.js to run together with server.js rather than runing them separately.
const math = require("./math");
console.log(subtract(10,7));


//ES6 model illustration

import {add, subtract} from './math.js';

console.log(subtract(10,7));
console.log(add(5,3));

# Introduction to Express?
Express is a framework not a programming language.
## what is Framework?
A framwork is an extention of programming language that can be used to build software rapidily.
## characteristics of Express.
- Express is a package
- Gives some reuseable codes to simplify work flow 
- when programming language is learnt then ready to dive into frontend development, backend development or, mobile development working on frameworks will be raw.
- Express Framwork is used to build backend on Node.js.
- It is minimalist web framework and straightforward to get started with.
- Minimalist web framwork for Node - adds structure withoutr bloat.
- handles HTTP requests, routes, and responses like a pro.
## Reletionship between Node and Express
- Node is just like Engine while Express is like a dashboard with GPS, speedometer, and auto-pilot.
- Express gives some codes for building a web server on nodejs.
## Why Express in 2025?
- 99% of node web apps use it (per Stack Overflow surveys).
- Integrates with ORMs (e.g Sequelize), auth, libraries like (JWT), and testing (Jest).
- Battle-tested: Secure, performant, and extensible."
## Installing Express
- RUN: npm install express.
## What happens under the hood:
- NPM downloads Express from the registry.
- Creates/Updates package.json (add dependencies).
- Add node_modules/ folder (don't commit this!).
- generates package-lock.json (locks exact version for consistency).
## Raw Node.js HTTPS server: The DIY way (no express yet).
- In this session we dont need NPM yet, although it has been install but will be codenmed to use built-in module
## Code with breif explanations.
## // raw-server.js (No NPM needed!)
- const http = require('http'): // Built-in module, there http module is the protocol that is used to communicate over the internet,esspecially when building an API backend http is needed for communication. In built-in modules slach isn't required, just write the module's name. read more about it on the nodejs website.
- Then create new instance of server by acessing the method (i.e, const server = http.createServer) on http. 
## const server = http.createServer((req, res) => { [from this line 121 down to line 121 are called callback functions, note: where there are // are just comments which isn't part of the codes, just to make statements, browsr wil ignore that]

## const http = require("http"); [callback functions starts here]
const server = http.createServer((req, res) => {
if (req.method === 'GET' && req.url === '/') {
res.writeHead(200, {"content-Type": "text/plain"}); 
res.end("Hello from Raw Node.js!"); 
} else {
    res.writeHead(404, {"content-Type": 'text/plain' });
    res.end("Not Found :(");
}
 });

const PORT = 3000;
server.listen(PORT,() =>{
    console.log(`Raw Server running on http://localhost:${PORT}`);
## }); [callback functions ends here]
- this callback function will take two diameters which are (req, and res), any other could be used but the convention is to use (req, res)
- request(req): is the incoming request from the frontend or from the machine that is trying to access your server
- response(res): is the response the server will return, to the request. 
 - ## if (req.method === 'GET' && req.url === '/') [This is called endpoint] 
 -  Inorder to define a method, we need to check the method it self and the url, we have diffierent kind of methods: GET, POST, PUT,PATCH & DELETE the "url(req.url=== '/')" the "/" in the url is the root, the above endpoint is a GET request, if this is the end point the user is targetting, it has to return the the below illustration:
## res.writeHead(200, {"content-Type": "text/plan"});
- The [(200, {'Content-Type': 'text/plan'});] is the status code
- If it is a plain text it will send, the below text:
## res.end("Hello from Raw Node.js!"); 
- Or else, if the root is wrong it would return 
## } else {
   ## res.writeHead(404, {"Content-Type": "text/plain" });
   ## res.end("Not Found :(");
## }
- Error:404, Not Found
- The [(200, {'Content-Type': 'text/plan'});] is the status code
- The result match with the GET condition (Raw Server running on http://localhost:3000) or the root http://localhost:3000/ but once something is added to the slash
- GET method: when you open your browser go to an address the method is GET method.
## Simple server from express 
## const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send("Hello from express!");
});

app.listen(port,() => {
    console.log (`Example app listening on port ${port}`);`
 ## });
 - Compare the line of in-built server to that of express 
 - Get is being tergeted in both server but, the express root is just the / 
 - const PORT: the PORT is like a door, your machines has different ports, they are working from one port or the other, but we are opening a port like a window for the particular server so if anyone is coming to your computer which is a local host, later when you deploy to the server maybe on the cloud, you will have an IP Address instead of localhost.
 - Localhost is your local computer, when you deploy your application maybe on computer or cloud to the server whenever the server is stopped from the computer, the server can't be reached,  until it is active. Reason local computers can't be used because the activeness is limited. So mainframes are being used for servers because they work continuously without stoppage, resourses on the server could be reached. 
 - The `const express = require('express');` indicate it is from express modules 
 - handling error is differ if route do not exist then it is done oneself, also PORT could be changed 
 - Run & Test: 
 node raw-server.js
 visit: http://localhost:3000 - "Hello from Raw Node.js!"
 Pain-Points: Manual everything - no auto-parsing. no easy routes.Scalable? Yes,but tedious for >1 endpoint.
 - When server is deployed on the cloud you have IP address rather to have localhost, the IP address will be linked to a perticular domain,maybe API/, myAPP., myapp.com and also a PORT will be given i.e port 5000, therefore when you give access of to the address they can easily go through what you have on the server, that is the address you will give those need to go through your resources. It is called route at the frontend,at the main route we will still have sub route for login, registration,and the likes.
 ## Breakdown of Express 
 - app.get(path, callback): Matches URL+method;callback=(request,response).
 - req: Incoming data (headers, params).
 - res: Outgoing (send, json, status).
 - Error Check: if port busy? change to 3001.(Express auto-handles 404s!)
## Express middleware: 
Express Middleware are like gate keepers. They are functions that process requests before they hit the routes(e.g., logging, AUTH.(authentication) checks), just like a security with a scanning tool, that scans every passenger.

                                                       _____Middleware Stack_____
                                                      |                          |
                                                         next()       next()        
                                     Resquest________[1]_________[2]____________[3]_______Response
                                                      ^           ^              ^
                                                      |           |              |
                                                      |           |              |
                                                     Body 
                                                    Parsing   Authentication    Router
                                            It is very important you called "next" in the middleware

Remeber, somebody(client) is making a request to the backend, this middleware will stand on the way to check the request or maybe perform some operations on the request. The illustration above shows how the middleware check request, when a resquest happens,it hit a space called body parsing in middleware, then move to the next middleware called authentication, run some authentication checks, then move to next middleware router makes some router checks before you could get a response.
## Types of MIddleware:
- Built-in Middlewares: JSON PARSING. A middleware that comes with express
Json passing is middleware that parses the body.
- What is the body: 
GET request: The client is only geting resources from the server i.e when you hit the end point we currently define is would display `hello from Epress` without any input from the frontend(client), the backend(server) wonn't get anything from the frontend(client), i.e., Adding username password and the likes won't be possible, the client only reads informations.
POST request: This allows user(client) to send some information as `body` to the server, i.e., password,username etc. So the middleware called json allow us to have access to the particular data client sent, it is a middleware that comes with Express.
## Json middleware
## app.use(express.json()); //Json
app.post('/echo', (req, res) => {
    res.json({ echoed: req.body});//req.body now availables
});app.use(express.json()); //Json

app.post('/echo', (req, res) => {
    res.json({ echoed: req.body});//req.body now availables
## });
The above reuseable code won't run on the browser, because:
`app.post('/echo', (req, res) => {` => this POST request, brower is meant to get something therefore GET request only works on server. 
To make  a POST request the request has to be made from the fontend, or for whichever away you will use for building your backend. POST request is to create something, send information i.e. login or register, you always make a POST request, javescript is used to send those request, browser can't make a POST request. Unfortunately frontend can't be built, this is a backend project, with this reasons backend developer make use of some tools that cam be used to stimulate a request to the backend one of the tools is called THUNDER CLIENT, it allows you to make a request to (stimulate) the frontend.
## The Thunder client:
- Dowload the app from your VS 
- Launch the app from your VS
- Open new request 
- Change to POST 
- Write The body 
- restart the server from the terminal
- Click start from the thunderclient app
- The body, same thing can be returned has a response, normally we don't return body has a response, we process it at the backend so can be save to the database. Rather to `res.json({ echoed: req.body});`, this ` console.log(req.body);` was console it then returned, beause it is very much available and has access to it. This could be possible because of this middleware `app.use(express.json());`. Once Middleware is not available the new request will be undefined, because the middleware helps pass the body allows us to have access to req.body.

## app.use(express.json()); //parses Json authomatically

app.post('/echo', (req, res) => {
    console.log(req.body);
    res.json({ echoed: req.body});//req.body now availables
# });
- We can have our middleware by writting them.
- Middlewares have to be in order as you want them to run.
- it is very important to call next in the middleware,check the information diagram above, NEXT define each steps,in the `app.use(express.json());` there's is a next implemented in it, calling of next make it work jump on the next stage.

# Route parameters
Route parameters allow use to extract dynamic data from URLs (e.g.,/user/1234). 
## app.get('/user/id:', (req, res) => { 
    const id= req.params.id;
    console.log(id);
    res.send("");
## });
app.get('/user/id:', (req, res) => { [not compulsory it should be id, might be anything, but that must also define the paramas ]
    const id= req.params.id;

Not compulsory it should be id, might be anything, but that must also define const id.
    app.get('/user/d:', (req, res) => { 
    const id= req.params.d;
## Request.Query (how to add the query)
We can also grade the query params, actually used to search
## app.get("/search", (req, res) => {
    const id= req.query;
    console.log(id);
    res.send(id);  
## });
Add: localhost:3000/search?id=30, to the end point at the thunderclient and output will be 
{
    `"id":"30"`
}

## To remove the value and not the object.
## app.get("/search", (req, res) => {
    const id= req.query.id;
    console.log(id);
    res.send(id);   
## });
output: 
`30`

# Enviroment variablies 
- Keep secret
- Intall dotenv
- Create a file (.env)
- Input your secret
- On the .js file (const port=process.env.port); can be anything [const ?=process.env.?]
- Do not put to gitup

# Nodemon:
- Run a scrip 
- Vist package.json file 
- Insert: "start": node filename i.e., "start": "node server.js".
- Then run the scrip "node start"
- If file name is changed, script name must be changed to exact same name 
## Node more is a package that is used to supercharge development
- Help get rid of restarting server manually 
- Install nodemon from terminal, [npm i -g nodemon].
- Create a gitignore file, add your .env and some other file you dint want to push