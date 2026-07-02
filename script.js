let display = document.getElementById('display');

function appendToDisplay(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function backspace() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expr = display.value;
    
    // Degree to Radians convert: sin(30) -> sin(30 * Math.PI / 180)
    expr = expr.replace(/Math\.sin\(/g, 'Math.sin((Math.PI/180)*');
    expr = expr.replace(/Math\.cos\(/g, 'Math.cos((Math.PI/180)*');
    expr = expr.replace(/Math\.tan\(/g, 'Math.tan((Math.PI/180)*');
    
    display.value = eval(expr);
  } catch {
    display.value = 'Error';
  }
}