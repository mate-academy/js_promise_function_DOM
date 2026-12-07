'use strict';

function waitFor(element, eventName) {
  // write your code here

  return new Promise((resolve, reject) => {
    element.addEventListener(eventName, (e) => {
      // if (e.target === element) {
      resolve(
        `It was ${eventName} on the element: ${element.nodeName}, id: ${element.id}.`,
      );
      // }
    });
  });
}

const printMessage = (message) => {
  // write your code here
  let div = document.querySelector('.message');

  if (!div) {
    div = document.createElement('div');
    div.classList.add('message');
    document.body.append(div);
  }

  div.textContent = message;
};

const loginField = document.getElementById('login');
const passwordField = document.getElementById('password');
const button = document.getElementById('submit');

waitFor(loginField, 'click').then(printMessage);
waitFor(passwordField, 'click').then(printMessage);
waitFor(button, 'click').then(printMessage);

waitFor(loginField, 'input').then(printMessage);
waitFor(passwordField, 'input').then(printMessage);

waitFor(loginField, 'blur').then(printMessage);
waitFor(passwordField, 'blur').then(printMessage);
waitFor(button, 'blur').then(printMessage);
