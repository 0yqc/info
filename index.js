document.getElementById("main").value = localStorage.getItem("content")

document.getElementById("main").addEventListener("input", function () {
	localStorage.setItem("content", document.getElementById("main").value)
})

document.addEventListener("visibilitychange", function () {
	localStorage.setItem("content", document.getElementById("main").value)
})