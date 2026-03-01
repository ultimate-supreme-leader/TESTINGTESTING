// https://randomuser.me/api/
//@TODO use only the fetch web api 

let url = "https://randomuser.me/api/";

const avatar = document.getElementById("avatar");
const fullname = document.getElementById("fullname");
const username = document.getElementById("username");
const email = document.getElementById("email");
const city = document.getElementById("city");
const btn = document.getElementById("btn");

function getRandomUser() {
  fetch(`${url}?t=${Date.now()}`)
    .then(response => response.json())
    .then(data => {
      const user = data.results[0];

      avatar.src = user.picture.large;
      fullname.textContent = `${user.name.title} ${user.name.first} ${user.name.last}`;
      username.textContent = user.login.username;
      email.textContent = user.email;
      city.textContent = `${user.location.city}, ${user.location.country}`;
    });
}

btn.addEventListener("click", getRandomUser);
getRandomUser();
