(function (root, factory) {
  // Support UMD (CommonJS, AMD, and Browser Globals)
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    // Expose as global variable (e.g., window.$u or window.myUtils)
    root.myUtils = root.$u = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // Constructor function
  function MyUtils(selector) {
    // Allow calling $u() without the 'new' keyword
    if (!(this instanceof MyUtils)) {
      return new MyUtils(selector);
    }

    if (typeof selector === 'string') {
      this.elements = Array.from(document.querySelectorAll(selector));
    } else if (selector instanceof HTMLElement) {
      this.elements = [selector];
    } else {
      this.elements = [];
    }
  }

  // Prototype methods (Chainable instance methods)
  MyUtils.prototype.addClass = function (className) {
    this.elements.forEach(el => el.classList.add(className));
    return this; // Return 'this' for chaining
  };

  MyUtils.prototype.on = function (event, callback) {
    this.elements.forEach(el => el.addEventListener(event, callback));
    return this;
  };

  MyUtils.prototype.html = function (content) {
    if (content === undefined) {
      return this.elements[0] ? this.elements[0].innerHTML : undefined;
    }
    this.elements.forEach(el => (el.innerHTML = content));
    return this;
  };

  // Static utility methods (Attached directly to the function object)
  MyUtils.debounce = function (fn, delay = 300) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  };

  MyUtils.doWork = function () {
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
  };

  return MyUtils;
}));
