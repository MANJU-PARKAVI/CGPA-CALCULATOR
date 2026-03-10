function createFields() {
    let count = parseInt(document.getElementById("count").value);
    let subjectsDiv = document.getElementById("subjects");

    subjectsDiv.innerHTML = "";
    document.getElementById("result").innerHTML = "";

    if (isNaN(count) || count <= 0) {
        alert("Please enter a valid number of subjects.");
        return;
    }

    for (let i = 1; i <= count; i++) {
        subjectsDiv.innerHTML += `
            <div>
                <h4>Subject ${i}</h4>
                <span><b>Enter Credit:</b></span>
                <input type="number" id="credit${i}" placeholder="Enter Credit" min="0">
                <span>
                <span ><b>Enter Grade Point:</b></span>
                <input type="number" id="grade${i}" placeholder="Enter Grade Point (0-10)" min="0" max="10">
                </span>
            </div>
        `;
    }
}

function calculateCGPA() {
    let count = parseInt(document.getElementById("count").value);
    let totalCredits = 0;
    let totalPoints = 0;

    for (let i = 1; i <= count; i++) {

        let credit = parseFloat(document.getElementById("credit" + i).value);
        let grade = parseFloat(document.getElementById("grade" + i).value);

        if (isNaN(credit) || isNaN(grade)) {
            alert("Please fill all fields for Subject " + i);
            return;
        }

        totalCredits += credit;
        totalPoints += credit * grade;
    }

    if (totalCredits === 0) {
        alert("Total credits cannot be zero.");
        return;
    }

    let cgpa = totalPoints / totalCredits;

    document.getElementById("result").innerHTML =
        "Your CGPA is: " + cgpa.toFixed(2);
}