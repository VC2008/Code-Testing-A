// Goal: load profile.json and show name + role in #out
const xhr2 = new XMLHttpRequest();
xhr2.open("GET", "profile.json", true);

xhr2.onload = function () {
  if (xhr2.status === 200) {
    const data = JSON.parse(xhr2.responseText);
    document.getElementById("out").innerHTML = `
      <h2>${data.name}</h2>
      <p>Role: ${data.role}</p>
    `;
  } else {
    document.getElementById("out").textContent = "Error: " + xhr2.status;
  }
};

xhr2.onerror = function () {
  document.getElementById("out").textContent = "Network error.";
};

xhr2.send();

async function loadData(params) {
    try {
        const res = await fetch("Data.json")
        const data = await res.json()
        console.log(data)
    } catch (err) {
        console.error("Unable to load" )
    }
}