const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const bmiValueSpan = document.getElementById("bmiValue");
const bmiCategorySpan = document.getElementById("bmiCategory");
const vitalsForm = document.getElementById("vitalsForm");
const tableBody = document.getElementById("patientTableBody");
const emptyState = document.getElementById("emptyState");

let allPatients = [];

/* =========================
   REAL-TIME BMI CALCULATION
========================= */

heightInput.addEventListener("input", calculateBMI);
weightInput.addEventListener("input", calculateBMI);

function calculateBMI() {
    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);

    if (!heightCm || !weightKg) {
        bmiValueSpan.textContent = "--";
        bmiCategorySpan.textContent = "";
        return;
    }

    const heightM = heightCm / 100;
    const bmi = (weightKg / (heightM * heightM)).toFixed(1);

    const category = getBmiCategory(bmi);

    bmiValueSpan.textContent = bmi;
    bmiCategorySpan.textContent = `(${category})`;

    bmiCategorySpan.className = getBmiColorClass(category);
}

function getBmiCategory(bmi) {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
}

function getBmiColorClass(category) {
    if (category === "Normal") return "bmi-green";
    if (category === "Overweight") return "bmi-orange";
    return "bmi-red";
}

/* =========================
   FORM SUBMISSION
========================= */

vitalsForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const patientId = document.getElementById("patientId").value;
    const height = heightInput.value;
    const weight = weightInput.value;
    const systolic = document.getElementById("systolic").value;
    const diastolic = document.getElementById("diastolic").value;

    const bmi = parseFloat(bmiValueSpan.textContent);
    const bmiCategory = getBmiCategory(bmi);

    const fhirObservation = buildFhirObservation(
        patientId,
        height,
        weight,
        bmi,
        systolic,
        diastolic
    );

    saveObservation(fhirObservation, patientId, bmi, systolic, diastolic, bmiCategory);
});

/* =========================
   FHIR JSON BUILDER
========================= */

function buildFhirObservation(patientId, height, weight, bmi, systolic, diastolic) {
    return {
        resourceType: "Observation",
        status: "final",
        category: [{
            coding: [{
                system: "http://terminology.hl7.org/CodeSystem/observation-category",
                code: "vital-signs",
                display: "Vital Signs"
            }]
        }],
        code: {
            coding: [{
                system: "http://loinc.org",
                code: "85353-1",
                display: "Vital signs, weight, height, and BMI panel"
            }],
            text: "Vital Signs Panel"
        },
        subject: {
            reference: `Patient/${patientId}`
        },
        effectiveDateTime: new Date().toISOString(),
        component: [
            createComponent("8302-2", "Body height", height, "cm"),
            createComponent("29463-7", "Body weight", weight, "kg"),
            createComponent("39156-5", "Body mass index", bmi, "kg/m2"),
            createComponent("8480-6", "Systolic blood pressure", systolic, "mm[Hg]"),
            createComponent("8462-4", "Diastolic blood pressure", diastolic, "mm[Hg]")
        ]
    };
}

function createComponent(code, display, value, unit) {
    return {
        code: {
            coding: [{
                system: "http://loinc.org",
                code: code,
                display: display
            }]
        },
        valueQuantity: {
            value: Number(value),
            unit: unit,
            system: "http://unitsofmeasure.org",
            code: unit
        }
    };
}

/* =========================
   API + UI UPDATE
========================= */

function saveObservation(fhirData, patientId, bmi, systolic, diastolic, category) {

    // ---- POST TO BACKEND ----
    fetch("/api/fhir/observation", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(fhirData)
    });

    // ---- UPDATE UI ----
    allPatients.push({
        patientId,
        bmi,
        bp: `${systolic}/${diastolic}`,
        category
    });

    renderTable(allPatients);
    vitalsForm.reset();
    bmiValueSpan.textContent = "--";
    bmiCategorySpan.textContent = "";
}

/* =========================
   TABLE RENDERING
========================= */

function renderTable(patients) {
    tableBody.innerHTML = "";

    if (patients.length === 0) {
        emptyState.classList.remove("hidden");
        return;
    }

    emptyState.classList.add("hidden");

    patients.forEach(p => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${p.patientId}</td>
            <td>${p.bmi}</td>
            <td>${p.bp}</td>
            <td class="${getStatusClass(p.category)}">${p.category}</td>
        `;

        tableBody.appendChild(row);
    });
}

function getStatusClass(category) {
    if (category === "Normal") return "status-normal";
    if (category === "Overweight") return "status-overweight";
    return "status-obese";
}

/* =========================
   SEARCH & FILTER
========================= */

function searchPatient() {
    const query = document.getElementById("searchInput").value.trim();
    const filtered = allPatients.filter(p => p.patientId.includes(query));
    renderTable(filtered);
}

function filterPatients(type) {
    if (type === "ALL") {
        renderTable(allPatients);
        return;
    }
    const filtered = allPatients.filter(p => p.category.toUpperCase() === type);
    renderTable(filtered);
}
