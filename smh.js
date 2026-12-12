// for https://www.smh.com.au/*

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
