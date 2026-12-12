console.log('init pwUtils');

const pwUtils = window.pwUtils = {
	scPlaybook(){
		let scriptTag = document.getElementById("__NEXT_DATA__");
	    let jsonString = scriptTag.text;
	    let jsonObj = JSON.parse(jsonString);
	    let content = jsonObj.props.pageProps.data.post.content;
	    let contentString = content.toString();
	    document.writeln(contentString);
	}
}
