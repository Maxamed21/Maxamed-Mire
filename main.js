 

function Chtwo(){
  let codeSt = `var num1 = 0, num2 = 0;
num1 = Number("35");
num2 = Number.parseInt("237");
var str = "";
var num3 = 125;
str = num3.toString();
console.log(str);`;
  document.getElementById("Mire").innerHTML = `<pre>${codeSt}
<button onclick="runchTwo()">Run</button>`;
  document.getElementById("result").innerHTML = "";
}

function runchTwo() {
  let num1 = 0, num2 = 0;
  num1 = Number("35");
  num2 = Number.parseInt("237");
  let str = "";
  let num3 = 125;
  str = num3.toString();
  document.getElementById("result").innerHTML =
    "num1 = " + num1 + "<br>num2 = " + num2 + "<br>str = " + str;
}

function ChTree() {
  let codeSt = `let a = 5;
let b = 10;
a = a + b;
b = a - b;
a = a - b;
let temp = a;
a = b;
b = temp;
console.log("After swapping: a = " + a + ", b = " + b);`;
  document.getElementById("Mire").innerHTML = `<pre>${codeSt}
<button onclick="runChThree()">Run</button></pre>`;
  document.getElementById("result").innerHTML = "";
}

function runChThree() {
  let a = 5, b = 10;
  a = a + b; b = a - b; a = a - b;
  let temp = a; a = b; b = temp;
  document.getElementById("result").innerHTML =
    "After swapping: a = " + a + ", b = " + b;
}

function ChFour() {
  let codeS = `for (let i=0; i<3; i++){
  for (let j=0; j<3; j++){
    console.log(\`(\${i}, \${j})\`);
  }
}
for (let i=0; i<5; i++){
  if(i === 3) break;
  console.log(i);
}
for (let i=0; i<5; i++){
  if(i === 2) continue;
  console.log(i);
}`;
  document.getElementById("Mire").innerHTML = `<pre>${codeS}
<button onclick="runChFour()">Run</button></pre>`;
  document.getElementById("result").innerHTML = "";
}

function runChFour() {
  let output = "";
  for (let i=0; i<3; i++) {
    for (let j=0; j<3; j++) {
      output += `(${i},${j}) `;
    }
  }
  output += "<br>";
  for (let i=0; i<5; i++) {
    if(i === 3) break;
    output += i + " ";
  }
  output += "<br>";
  for (let i=0; i<5; i++) {
    if(i === 2) continue;
    output += i + " ";
  }
  document.getElementById("result").innerHTML = output;
}

function ChFive() {
  let codeS = `function functionName() {
  console.log("Hello!");
}
functionName();

function getGreeting() {
  return "Hello, welcome!";
}
console.log(getGreeting());

function greet(name="Guest") {
  console.log("Hello, " + name + "!");
}
greet();
greet("Ali");

const greet2 = function(name){
  console.log("Hello, " + name + "!");
};
greet2("Ali");

const greet3 = name => console.log("Hello, " + name + "!");
greet3("Sara");`;
  document.getElementById("Mire").innerHTML = `<pre>${codeS}
<button onclick="runChFive()">Run</button></pre>`;
  document.getElementById("result").innerHTML = "";
}

function runChFive() {
  let output = "";
  function functionName() { output += "Hello!<br>"; }
  functionName();
  function getGreeting() { return "Hello, welcome!"; }
  output += getGreeting() + "<br>";
  function greet(name="Guest") { output += "Hello, " + name + "!<br>"; }
  greet(); greet("Ali");
  const greet2 = function(name){ output += "Hello, " + name + "!<br>"; };
  greet2("Ali");
  const greet3 = name => output += "Hello, " + name + "!<br>";
  greet3("Sara");
  document.getElementById("result").innerHTML = output;
}

// Assignments
function AssignmentOne() {
  let codeString = `


let x = 10;
if (x > 5) console.log("x is greater than 5");
if (x < 20) console.log("x is less than 20");
if (x === 10) console.log("x equals 10");
if (x != 15) console.log("x is not 15");
if (x >= 10) console.log("x is greater than or equal to 10");

let grade = 85;
if (grade >= 90) console.log("A");
else if (grade >= 80) console.log("B");
else if (grade >= 70) console.log("C");
else if (grade >= 60) console.log("D");
else if (grade < 60) console.log("F");


let age = 18;
if (age < 13) console.log("Child");
else if (age < 18) console.log("Teen");
else console.log("Adult");

let num = -5;
if (num > 0) console.log("Positive");
else console.log("Negative");

let isLogged = false;
if (isLogged) console.log("Welcome!");
else console.log("Please log in.");

let temp = 30;
if (temp > 40) console.log("Hot");
else console.log("Cool");

let raining = true;
if (raining) console.log("Take an umbrella");
else console.log("Enjoy your day");


let day = 3;
switch(day){
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  default: console.log("Weekend");
}

let fruit = "apple";
switch(fruit){
  case "banana": console.log("Yellow fruit"); break;
  case "apple": console.log("Red or green fruit"); break;
  case "orange": console.log("Citrus fruit"); break;
  default: console.log("Unknown fruit");
}

let color = "blue";
switch(color){
  case "red": console.log("Color of fire"); break;
  case "blue": console.log("Color of sky"); break;
  case "green": console.log("Color of nature"); break;
  default: console.log("Unknown color");
}

let mode = "dark";
switch(mode){
  case "light": console.log("Light mode activated"); break;
  case "dark": console.log("Dark mode activated"); break;
  default: console.log("Default mode");
}

let score = 2;
switch(score){
  case 0: console.log("Bad"); break;
  case 1: console.log("Poor"); break;
  case 2: console.log("Average"); break;
  case 3: console.log("Good"); break;
  case 4: console.log("Excellent"); break;
  default: console.log("Invalid");
}`

  document.getElementById("Mire").innerHTML = `<pre>${codeString}
<button onclick="runAssignmentOne()">Run</button></pre>`;
  document.getElementById("result").innerHTML = "";
}
function AssignmentOne() {
  let codeString = `// Assignment One: If, Else If, Else, Switch Case examples

// IF Examples (5)
let x = 10;
if (x > 5) console.log("x is greater than 5");
if (x < 20) console.log("x is less than 20");
if (x === 10) console.log("x equals 10");
if (x != 15) console.log("x is not 15");
if (x >= 10) console.log("x is greater than or equal to 10");

// ELSE IF Examples (5)
let grade = 85;
if (grade >= 90) console.log("A");
else if (grade >= 80) console.log("B");
else if (grade >= 70) console.log("C");
else if (grade >= 60) console.log("D");
else console.log("F");

// ELSE Examples (5)
let age = 18;
if (age < 13) console.log("Child");
else if (age < 18) console.log("Teen");
else console.log("Adult");

let num = -5;
if (num > 0) console.log("Positive");
else console.log("Negative");

let isLogged = false;
if (isLogged) console.log("Welcome!");
else console.log("Please log in.");

let temp = 30;
if (temp > 40) console.log("Hot");
else console.log("Cool");

let raining = true;
if (raining) console.log("Take an umbrella");
else console.log("Enjoy your day");

// SWITCH Examples (5)
let day = 3;
switch(day){
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  case 4: console.log("Thursday"); break;
  case 5: console.log("Friday"); break;
  default: console.log("Weekend");
}

let fruit = "apple";
switch(fruit){
  case "banana": console.log("Yellow fruit"); break;
  case "apple": console.log("Red or green fruit"); break;
  case "orange": console.log("Citrus fruit"); break;
  default: console.log("Unknown fruit");
}

let color = "blue";
switch(color){
  case "red": console.log("Color of fire"); break;
  case "blue": console.log("Color of sky"); break;
  case "green": console.log("Color of nature"); break;
  default: console.log("Unknown color");
}

let mode = "dark";
switch(mode){
  case "light": console.log("Light mode activated"); break;
  case "dark": console.log("Dark mode activated"); break;
  default: console.log("Default mode");
}

let score = 2;
switch(score){
  case 0: console.log("Bad"); break;
  case 1: console.log("Poor"); break;
  case 2: console.log("Average"); break;
  case 3: console.log("Good"); break;
  case 4: console.log("Excellent"); break;
  default: console.log("Invalid");
}`;

  document.getElementById("Mire").innerHTML = `<pre>${codeString}
<button onclick="runAssignmentOne()">Run</button></pre>`;
  document.getElementById("result").innerHTML = "";
}


function runAssignmentOne() {
  let output = "<strong>Assignment One Output:</strong><br><br>";


  let x = 10;
  output += "<u>IF Examples:</u><br>";
  if (x > 5) output += "x is greater than 5<br>";
  if (x < 20) output += "x is less than 20<br>";
  if (x === 10) output += "x equals 10<br>";
  if (x != 15) output += "x is not 15<br>";
  if (x >= 10) output += "x is greater than or equal to 10<br>";

  
  output += "<br><u>ELSE IF Examples:</u><br>";
  let grade = 85;
  if (grade >= 90) output += "Grade: A<br>";
  else if (grade >= 80) output += "Grade: B<br>";
  else if (grade >= 70) output += "Grade: C<br>";
  else if (grade >= 60) output += "Grade: D<br>";
  else output += "Grade: F<br>";

 
  output += "<br><u>ELSE Examples:</u><br>";
  let age = 18;
  if (age < 13) output += "Child<br>";
  else if (age < 18) output += "Teen<br>";
  else output += "Adult<br>"; 

  let num = -5;
  if (num > 0) output += "Positive<br>";
  else output += "Negative<br>"; 

  let isLogged = false;
  if (isLogged) output += "Welcome!<br>";
  else output += "Please log in.<br>";

  let temp = 30;
  if (temp > 40) output += "Hot<br>";
  else output += "Cool<br>";

  let raining = true;
  if (raining) output += "Take an umbrella<br>"; 
  else output += "Enjoy your day<br>";


  output += "<br><u>SWITCH Examples:</u><br>";

  let day = 3;
  switch(day){
    case 1: output += "Monday<br>"; break;
    case 2: output += "Tuesday<br>"; break;
    case 3: output += "Wednesday<br>"; break; 
    case 4: output += "Thursday<br>"; break;
    case 5: output += "Friday<br>"; break;
    default: output += "Weekend<br>";
  }

  let fruit = "apple";
  switch(fruit){
    case "banana": output += "Yellow fruit<br>"; break;
    case "apple": output += "Red or green fruit<br>"; break; 
    case "orange": output += "Citrus fruit<br>"; break;
    default: output += "Unknown fruit<br>";
  }

  let color = "blue";
  switch(color){
    case "red": output += "Color of fire<br>"; break;
    case "blue": output += "Color of sky<br>"; break; 
    case "green": output += "Color of nature<br>"; break;
    default: output += "Unknown color<br>";
  }

  let mode = "dark";
  switch(mode){
    case "light": output += "Light mode activated<br>"; break;
    case "dark": output += "Dark mode activated<br>"; break; 
    default: output += "Default mode<br>";
  }

  let score = 2;
  switch(score){
    case 0: output += "Bad<br>"; break;
    case 1: output += "Poor<br>"; break;
    case 2: output += "Average<br>"; break; 
    case 3: output += "Good<br>"; break;
    case 4: output += "Excellent<br>"; break;
    default: output += "Invalid<br>";
  }

  document.getElementById("result").innerHTML = output;
}



let tries = 0;
let locked = false;

function AssignmentTwo() {
  document.getElementById("Mire").innerHTML = "";
  document.getElementById("result").innerHTML = `
    <div class="login-box">
      <h2>Login Form</h2>
      <input type="text" id="user" placeholder="Username">
      <input type="password" id="pass" placeholder="Password">
      <button onclick="login()">Login</button>
      <button onclick="clearForm()">Clear</button>
      <p id="msg" style="margin-top:10px;"></p>
    </div>
  `;
}

function focusAndWarn(elem, message) {
  elem.classList.add('error', 'shake');
  elem.focus();
  setTimeout(() => elem.classList.remove('shake'), 380);
  setTimeout(() => elem.classList.remove('error'), 2200);
  const msg = document.getElementById('msg');
  msg.textContent = message;
}

function login() {
  if (locked) {
    document.getElementById("msg").textContent = "Fadlan sug 30 ilbiriqsi ka hor intaadan isku dayin.";
    return;
  }

  const userEl = document.getElementById("user");
  const passEl = document.getElementById("pass");
  let user = userEl.value.trim();
  let pass = passEl.value.trim();

  if (user === "" && pass === "") { focusAndWarn(userEl, "Fadlan geli username iyo password!"); return; }
  if (user === "") { focusAndWarn(userEl, "Fadlan geli username!"); return; }
  if (pass === "") { focusAndWarn(passEl, "Fadlan geli password!"); return; }

  if (user === "Bile" && pass === "0505") {
    document.getElementById("msg").className = 'success';
    document.getElementById("msg").textContent = "Ku soo dhawoow, " + user + "!";
    tries = 0;
  } else {
    tries++;
    const msg = document.getElementById("msg");
    msg.className = '';
    if (tries >= 3) {
      locked = true;
      msg.textContent = "Isku dayo badan! Sug 30 ilbiriqsi...";
      setTimeout(() => {
        locked = false;
        tries = 0;
        msg.textContent = "Waxaad mar kale isku dayi kartaa hadda.";
      }, 30000);
    } else {
      msg.textContent = `Password khaldan! (${3-tries} isku dayo ayaa haray)`;
      passEl.classList.add('error', 'shake');
      passEl.focus();
      setTimeout(() => passEl.classList.remove('shake'), 380);
      setTimeout(() => passEl.classList.remove('error'), 2200);
    }
  }
}

function clearForm() {
  document.getElementById("user").value = "";
  document.getElementById("pass").value = "";
  const msg = document.getElementById("msg");
  msg.textContent = "Wax walba waa nadiifiyey!";
  msg.className = '';
  document.getElementById("user").focus();
}



let users = {};
let loggedInUser = null;

function AssignmentThree() {
  document.getElementById("Mire").innerHTML = "";
  document.getElementById("result").innerHTML = `
    <div class="auth-box">
      <h2>Register / Login</h2>

      <div class="group">
        <input type="text" id="regUser" placeholder="Register username">
        <input type="password" id="regPass" placeholder="Register password">
        <button onclick="register()">Register</button>
        <button onclick="clearRegister()">Clear</button>
        <div class="msg" id="regMsg"></div>
      </div>

      <hr>

      <div class="group">
        <input type="text" id="loginUser" placeholder="Login username">
        <input type="password" id="loginPass" placeholder="Login password">
        <button onclick="login()">Login</button>
        <button onclick="logout()" id="logoutBtn" style="display:none;background:#e74c3c;">Logout</button>
        <div class="msg" id="loginMsg"></div>
      </div>

      <textarea id="commentInput" placeholder="Write a comment..." rows="3" disabled></textarea>
      <button id="commentBtn" onclick="submitComment()" disabled>Post Comment</button>

      <div id="commentsList"></div>
    </div>
  `;

  addInputListeners();
}

function addInputListeners() {
  const ids = ['regUser','regPass','loginUser','loginPass'];
  ids.forEach(id => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      el.classList.remove('error-border');
      const msgId = id.startsWith('reg') ? 'regMsg' : 'loginMsg';
      document.getElementById(msgId).textContent = '';
    });
  });
}

function highlightError(elId, message) {
  const el = document.getElementById(elId);
  el.classList.add('error-border');
  el.focus();
  const msgId = elId.startsWith('reg') ? 'regMsg' : 'loginMsg';
  document.getElementById(msgId).textContent = message;
}

function clearRegister() {
  document.getElementById('regUser').value = '';
  document.getElementById('regPass').value = '';
  document.getElementById('regUser').classList.remove('error-border');
  document.getElementById('regPass').classList.remove('error-border');
  document.getElementById('regMsg').textContent = '';
}

function register() {
  const user = document.getElementById('regUser').value.trim();
  const pass = document.getElementById('regPass').value.trim();

  if (!user && !pass) { highlightError('regUser','Geli username'); highlightError('regPass','Geli password'); return; }
  if (!user) { highlightError('regUser','Username waa bannaan'); return; }
  if (!pass) { highlightError('regPass','Password waa bannaan'); return; }
  if (users[user]) { highlightError('regUser','Username-kan wuu jiraa'); return; }

  users[user] = pass;
  loggedInUser = user;
  document.getElementById('regMsg').textContent = 'Registration guuleystay! Waxaad hadda login tahay: ' + user;
  enableComment();
  clearRegister();
}

function login() {
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value.trim();

  if (!user && !pass) { highlightError('loginUser','Geli username'); highlightError('loginPass','Geli password'); return; }
  if (!user) { highlightError('loginUser','Username waa bannaan'); return; }
  if (!pass) { highlightError('loginPass','Password waa bannaan'); return; }

  if (users[user] && users[user] === pass) {
    loggedInUser = user;
    document.getElementById('loginMsg').textContent = 'Ku soo dhawoow, ' + user;
    enableComment();
    document.getElementById('logoutBtn').style.display = 'inline-block';
    document.getElementById('loginUser').value = '';
    document.getElementById('loginPass').value = '';
  } else {
    highlightError('loginPass','Username ama password khaldan');
  }
}

function enableComment() {
  document.getElementById('commentInput').disabled = false;
  document.getElementById('commentBtn').disabled = false;
}

function submitComment() {
  if (!loggedInUser) return;
  const text = document.getElementById('commentInput').value.trim();
  if (!text) return;
  const comments = document.getElementById('commentsList');
  const time = new Date().toLocaleTimeString();
  comments.innerHTML = `<div class='single-comment'><strong>${escapeHtml(loggedInUser)}</strong> (${time}): ${escapeHtml(text)}</div>` + comments.innerHTML;
  document.getElementById('commentInput').value = '';
}

function logout() {
  loggedInUser = null;
  document.getElementById('loginMsg').textContent = 'Logged out';
  document.getElementById('logoutBtn').style.display = 'none';
  document.getElementById('commentInput').disabled = true;
  document.getElementById('commentBtn').disabled = true;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
}

function AssignmentFour() { alert("Assignment Four content goes here."); }





function About() {
  const info = `
    <strong>Name:</strong> Mahamed Ahmed Mire<br>
    <strong>ID:</strong>CS1500963<br>
    <strong>Faculty:</strong> Computer Science & IT<br>
    <strong>University:</strong> Jazeera University <br>
    <strong>Phone:</strong> +252 61 5760737<br>


  `;
  document.getElementById("Mire").innerHTML = "";
  document.getElementById("result").innerHTML = info;
}
