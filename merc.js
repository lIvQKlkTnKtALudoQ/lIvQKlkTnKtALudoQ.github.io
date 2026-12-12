// for https://www.illawarramercury.com.au/story/*

const hiddenDivs = document.getElementsByClassName('hidden paywall-content');

let clones = [];
for (const hiddenDiv of hiddenDivs) {
	clones.push(hiddenDiv.cloneNode(true));
}

for (const clone of clones) {
	clone.classList.remove('hidden');
	clone.classList.remove('paywall-content');

	document.body.append(clone);
}
