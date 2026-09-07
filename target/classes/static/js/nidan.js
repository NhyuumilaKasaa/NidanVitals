document.addEventListener("DOMContentLoaded", function () {

    const heightInput = document.getElementById("height");
    const weightInput = document.getElementById("weight");
    const bmiValueSpan = document.getElementById("bmiValue");
    const bmiCategorySpan = document.getElementById("bmiCategory");

    // hidden inputs
    const bmiInput = document.getElementById("bmi");
    const bmiCategoryInput = document.getElementById("bmiCategoryInput");

    heightInput.addEventListener("input", calculateBMI);
    weightInput.addEventListener("input", calculateBMI);

    function calculateBMI() {
        const height = parseInt(heightInput.value); // whole integer
        const weight = parseInt(weightInput.value); // whole integer

        if (!height || !weight) {
            bmiValueSpan.textContent = "--";
            bmiCategorySpan.textContent = "";
            bmiInput.value = "";
            bmiCategoryInput.value = "";
            return;
        }

        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);

        const category = getBmiCategory(bmi);

        bmiValueSpan.textContent = bmi.toFixed(1);
        bmiCategorySpan.textContent = category;

        // send to backend
        bmiInput.value = bmi.toFixed(1);
        bmiCategoryInput.value = category;
    }

    function getBmiCategory(bmi) {
        if (bmi < 18.5) return "Underweight";
        if (bmi < 25) return "Normal";
        if (bmi < 30) return "Overweight";
        return "Obese";
    }
});

/*
// Filters

document.addEventListener("DOMContentLoaded", () => {
  const rows = document.querySelectorAll(".patient-row");
  const buttons = document.querySelectorAll(".filters button");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.textContent.toLowerCase(); // all, normal, overweight, obese
      filterRows(filter);
    });
  });

  function filterRows(filter) {
    rows.forEach(row => {
      const status = row.dataset.status.toLowerCase();
      const bmi = parseFloat(row.dataset.bmi);
      const sys = parseInt(row.dataset.systolic);
      const dia = parseInt(row.dataset.diastolic);

      // 1. Apply red alert if BMI >= 30 OR BP >= 140/90
      const redAlert = (bmi >= 30) || (sys >= 140 && dia >= 90);

      // Reset colors
      row.querySelector(".patient-name").className = "patient-name";
      row.querySelector(".status").className = "status";

      // Apply normal/overweight/obese color
      if (status === "normal") row.querySelector(".status").classList.add("normal");
      if (status === "overweight") row.querySelector(".status").classList.add("overweight");
      if (status === "obese") row.querySelector(".status").classList.add("obese");

      // Apply red alert to name too
      if (redAlert) {
        row.querySelector(".patient-name").classList.add("red-alert");
        row.querySelector(".status").classList.add("red-alert");
      }

      // 2. Show/hide based on filter
      if (filter === "all") {
        row.style.display = "";
      } else {
        row.style.display = (status === filter) ? "" : "none";
      }
    });
  }
});
*/
