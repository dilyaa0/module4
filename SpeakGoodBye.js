(function (window) {

  var byeSpeaker = {};

  // speakWord stays private inside the IIFE
  var speakWord = "Good Bye";

  byeSpeaker.speak = function (name) {
    console.log(speakWord + " " + name);
  };

  window.byeSpeaker = byeSpeaker;

})(window);
