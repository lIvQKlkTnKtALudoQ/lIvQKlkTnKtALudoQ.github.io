// for https://scplaybook.com.au/*

function createUtil() {
  return {
    doWork() {
      window.setTimeout(
	    function(){
	      let scriptTag = document.getElementById("__NEXT_DATA__");
	      console.log('scriptTag', scriptTag);

	      let jsonString = scriptTag.text;
	      console.log('jsonString', jsonString);

	      let jsonObj = JSON.parse(jsonString);
	      console.log('jsonObj', jsonObj);

	      let content = jsonObj.props.pageProps.data.post.content;
	      console.log('content', content);

	      let contentString = content.toString();
	      console.log('contentString', contentString);

	      document.writeln(contentString);
	    },
	    1000
	  );
    }
  };
}

const util = createUtil();
