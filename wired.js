// for https://www.wired.com/*

addEventListener("DOMContentLoaded", (event) => {
	document.querySelectorAll('.paywall').forEach(element => {
		element.classList.remove('paywall');
	});
})
