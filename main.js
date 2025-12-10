const output = document.getElementById("output");

function loadData(type) {
    output.textContent = "Lading...";

    fetch(`https://jsonplaceholder.typicode.com/${type}`)
        .then(res => res.json())
        .then(data => {
            output.textContent = JSON.stringify(data, null, 2);
        })
        .catch(err => {
            output.textContent = "Xatolik: " + err;
        });
}

document.getElementById("btnPosts").onclick = () => loadData("posts");
document.getElementById("btnUsers").onclick = () => loadData("users");
document.getElementById("btnAlbums").onclick = () => loadData("albums");
document.getElementById("btnComments").onclick = () => loadData("comments");
document.getElementById("btnPhotos").onclick = () => loadData("photos");
document.getElementById("btnTodos").onclick = () => loadData("todos");
