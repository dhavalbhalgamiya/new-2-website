function checkInputHasValue(event) {
  let ele = event.target;
  var max_chars = 1;
  // console.log(ele.type, 'typeee');
  if (ele.value.length > max_chars) {
    ele.value = ele.value.substr(0, max_chars);
  }
  if (event.target.value.length > 0) {
    addClass(ele, 'has-value');
    // return false;
  } else {
    removeClass(ele, 'has-value');
  }
}

function addClass(element, eleClass) {
  let getElement = element,
    getClass = eleClass,
    arr;
  arr = getElement.className.split(' ');
  if (arr.indexOf(getClass) == -1) {
    getElement.className += ' ' + getClass;
  }
}

function removeClass(element, eleClass) {
  element.classList.remove(eleClass);
}

export { checkInputHasValue, addClass, removeClass };
