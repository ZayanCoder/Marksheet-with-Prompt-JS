let percentage = Number(prompt("Enter Your Percentage"));

if (percentage > 100) {
    alert("Invalid Percentage");
}
else if (percentage > 90) {
    alert("Grade A+");
}
else if (percentage > 80) {
    alert("Grade B");
}
else if (percentage > 70) {
    alert("Grade C");
}
else if (percentage >= 40) {
    alert("Grade D (Pass)");
}
else {
    alert("Fail");
}