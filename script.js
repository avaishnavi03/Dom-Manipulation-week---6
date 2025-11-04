const root = document.getElementById("root");

const heading = document.createElement("h2");
heading.textContent = "About Me";
root.appendChild(heading);

const btn = document.createElement("button");
btn.textContent = "Hide Info";
root.appendChild(btn);

const info = document.createElement("div");
info.innerHTML = "<p>Heyyy... Show and Hide button is working!</p>";
root.appendChild(info);

btn.onclick = function () {
  if (info.style.display === "none") {
    info.style.display = "block";
    btn.textContent = "Hide Info";
  } else {
    info.style.display = "none";
    btn.textContent = "Show Info";
  }
};
