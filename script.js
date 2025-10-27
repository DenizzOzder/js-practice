async function getUsers(url) {
  const response = await fetch(url);

  return console.log("All Users ", await response.json());
}

getUsers("https://jsonplaceholder.typicode.com/users");
