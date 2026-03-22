function calculateWater() {
  const weight = parseFloat(document.getElementById("weight").value);
  const activity = parseFloat(document.getElementById("activity").value);
  const climate = parseFloat(document.getElementById("climate").value);

  if (!weight) {
    alert("Please enter weight");
    return;
  }

  // Base formula
  let water = weight * 0.033;

  // Adjustments
  water = water * activity * climate;

  // Convert to liters (2 decimal)
  water = water.toFixed(2);

  document.getElementById("result").innerText =
    `You should drink about ${water} liters/day 💧`;
}