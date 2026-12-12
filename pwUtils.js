console.log('init pwUtils');

const pwUtils = window.pwUtils = {
	scPlaybook(){
		let scriptTag = document.getElementById("__NEXT_DATA__");
		let jsonString = scriptTag.text;
		let jsonObj = JSON.parse(jsonString);
		let content = jsonObj.props.pageProps.data.post.content;
		let contentString = content.toString();
		document.writeln(contentString);
	},

	mercury(){		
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
	},

	smh(){
		document.addEventListener("DOMContentLoaded", () => {
			window.setTimeout(
				function(){
				//get the JSON object created by SMH
				let content = window.INITIAL_STATE.page[Object.keys(window.INITIAL_STATE.page)[0]];

				//get the body content
				let bodyContent = content.asset.asset.body;

				//replace the placeholder elements with "content missing" text
				//TODO: replace the placeholder elements with the sorrect content
				const regex = /<x-placeholder.*?x-placeholder>/gis;
				bodyContent = bodyContent.replaceAll(regex, " <b>&lt;-- content missing --&gt;</b> ");

				//remove the "lock" class on the parent container
				let scrollLockElement = document.getElementsByClassName('lock')[0];
				scrollLockElement.classList = "";

				//delete the paywall content
				let paywallWrapperElement = document.getElementById('paywall-prompt-wrapper-piano-id');
				paywallWrapperElement.remove();

				//replace the limited body content with the full content 
				let bodyContentElement = document.querySelectorAll('[data-testid="body-content"]')[0];
				bodyContentElement.innerHTML = bodyContent;
				},
				3000
			);
		});
	},

	wired(){
		addEventListener("DOMContentLoaded", (event) => {
			document.querySelectorAll('.paywall').forEach(element => {
				element.classList.remove('paywall');
			});
		})
	}
}
