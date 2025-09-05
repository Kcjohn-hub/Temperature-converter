const myTemp = document.getElementById("my-temp");
const celsiusInput = document.getElementById("celsius");
const fahrenheitInput = document.getElementById("fahrenheit");
const resetBtn = document.getElementById("resetbtn");
//celsius to fahrenheit
celsiusInput.addEventListener("input", () => {
    let celsius = parseFloat(celsiusInput.value);
    let farhrenheit = celsius * 1.8 + 32;
    fahrenheitInput.value = farhrenheit
})
//fahrenheit to celsius
fahrenheitInput.addEventListener("input", () => {
  farhrenheit = parseFloat(fahrenheitInput.value);
  celsius = (farhrenheit - 32) / 1.8;
  celsiusInput.value = celsius; 
})

resetBtn.addEventListener('click', () => {
    
})