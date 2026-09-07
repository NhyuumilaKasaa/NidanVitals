// FHIR JSON BUILDER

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
