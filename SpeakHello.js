(function (window) {

  var helloSpeaker = {};

  // speakWord stays private inside the IIFE
  var speakWord = "Hello";

  helloSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  window.helloSpeaker = helloSpeaker;

})(window);
