/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const button = document.getElementById("convert_button")
button.addEventListener("click", function() {
    const input_value = document.getElementById("input_value").value
    if (validateInput(input_value)) {
      parsingconvertedstring(input_value)
    }
})

// Function 1: Validate the input value
// Input value -> Boolean
// Purpose: validate the input value so that a number is inputted.
// the original input is String (html input), can be nothing
// Valid input value: Natural number greater than or equal to zero.
// if validation pass, return true, otherwise false


function validateInput(input_value) {
  if (input_value === "") {
    alert("Nothing convert! Please enter a positive natural number.")
    return false
  }
  if (isNaN(input_value) ) {
    alert("Not a number! Please enter a positive Natural number.")
    return false
  }
  if (input_value < 0) {
    alert("Cannot enter negative! Please enter a positive Natural number.")
    return false
  }
  if ((input_value - Math.trunc(input_value)) !== 0) {
    alert("Not a natural number! Please enter a positive Natural number.")
    return false
  }
  return true
}

// Function 2: parse converted unit as string
// Positive Natural -> Void
// Purpose: convert the valid input value to a proper unit and display in html.

function parsingconvertedstring(input_value) {
  const unit_object = {idtext:["length_text", "volume_text", "mass_text"],
    unit1:["meter","liter", "kilo"],
    unit2:["feet", "gallon", "pound"], 
    conversion_rate:[3.281, 0.264, 2.204]}
  for (let i=0;i<3;i++) {
    const paragraphText = document.getElementById(unit_object.idtext[i])
    paragraphText.innerText = `${input_value} ${unit_object.unit1[i]}s = ${(Number(input_value)*unit_object.conversion_rate[i]).toFixed(3)} ${unit_object.unit2[i]} | ${input_value} ${unit_object.unit2[i]} = ${(Number(input_value)/unit_object.conversion_rate[i]).toFixed(3)} ${unit_object.unit1[i]}s`
  }
}
