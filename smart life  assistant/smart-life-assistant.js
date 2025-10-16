let age = Number(prompt("🏃‍♂ Enter your age:"));
let weight = Number(prompt("⚖️ Enter your weight (kg):"));

if ((age >= 18 && age <= 25 && weight >= 50 && weight <= 70) ||
    (age > 25 && age <= 40 && weight >= 60 && weight <= 80) ||
    (age > 40 && weight >= 55 && weight <= 75)) {
  alert("✅ You are fit for your age group!");
  console.log("✅ You are fit for your age group!");
} else if (weight < 50) {
  alert("⚠️ You are underweight for your age. Consider a healthy diet.");
  console.log("⚠️ You are underweight for your age. Consider a healthy diet.");
} else {
  alert("⚠️ You are overweight for your age. Try regular exercise!");
  console.log("⚠️ You are overweight for your age. Try regular exercise!");
}
let income = Number(prompt("💸 Enter your monthly income (₹):"));

if (income < 10000) {
  alert("💰 Spend cautiously and save more!");
  console.log("💰 Spend cautiously and save more!");
} else if (income >= 10000 && income < 30000) {
  alert("📊 Balanced budget!");
  console.log("📊 Balanced budget!");
} else {
  alert("🚀 Great! Consider investing in SIPs or mutual funds.");
  console.log("🚀 Great! Consider investing in SIPs or mutual funds.");
}

let dataUsed = Number(prompt("📱 Enter total mobile data used this month (GB):"));

if (dataUsed < 5) {
  alert("📶 Low usage");
  console.log("📶 Low usage");
} else if (dataUsed >= 5 && dataUsed < 15) {
  alert("📊 Normal usage");
  console.log("📊 Normal usage");
} else {
  alert("⚡ Heavy usage, consider a bigger plan!");
  console.log("⚡ Heavy usage, consider a bigger plan!");
}

let oldPassword = "admin123"; 
let userOld = prompt("🔐 Enter your old password:");
let newPass = prompt("🆕 Enter new password:");
let confirmPass = prompt("✅ Confirm new password:");

if (userOld === oldPassword) {
  if (newPass === confirmPass) {
    alert("🎉 Password changed successfully!");
    console.log("🎉 Password changed successfully!");
  } else {
    alert("❌ Passwords do not match!");
    console.log("❌ Passwords do not match!");
  }
} else {
  alert("❌ Old password is incorrect!");
  console.log("❌ Old password is incorrect!");
}

alert("✅ Thank you for using Smart Life Assistant!");
console.log("✅ Thank you for using Smart Life Assistant!");