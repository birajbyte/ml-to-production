console.log("JavaScript connected successfully!");
const form = document.getElementById("predictionForm");
const resultDiv = document.getElementById("result");
const predictBtn = document.getElementById("predictBtn");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const studentData = {
        hours_studied: Number(
            document.getElementById("hours_studied").value
        ),

        attendance: Number(
            document.getElementById("attendance").value
        ),

        prev_marks: Number(
            document.getElementById("prev_marks").value
        )
    };

    predictBtn.disabled = true;
    predictBtn.textContent = "Predicting...";
    resultDiv.textContent = "";

    try {
        const response = await fetch(
            "http://127.0.0.1:8000/predict",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(studentData)
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Prediction failed");
        }

        resultDiv.textContent = `Result: ${data.result}`;

        resultDiv.className =
            data.result === "Pass" ? "success" : "failure";

    } catch (error) {

        resultDiv.textContent = error.message;
        resultDiv.className = "error";

    } finally {

        predictBtn.disabled = false;
        predictBtn.textContent = "Predict Result";
    }
});
