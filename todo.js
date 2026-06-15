const id = (id) => document.getElementById(id);
const classes = (classes) => document.querySelector(classes);
const form = id('form');
const input = id('text');
const list = classes('ul');

function todo(e) {
  e.preventDefault();
  const text = input.value;
  if (text.trim() === '') {
    alert('Please enter a task');
  } else {
    input.style.border = '1px solid #ccc';
    inputVlau();
    btn1.style.display = 'block';
  }
}
function inputVlau() {
  list.innerHTML += `
    <li>${input.value}
    <span class="close">X</span>
    </li>
    `;
  input.value = '';
}

function closeTodo(event) {
  if (event.target.classList.contains('close')) {
    event.target.parentElement.remove();
  }
}

const btn1 = id('btn1');
function clearAll() {
  console.log('click');
  alert('Are you sure you want to clear all tasks?');
  list.innerHTML = '';
}
form.addEventListener('submit', todo);
list.addEventListener('click', closeTodo);
btn1.addEventListener('click', clearAll);
