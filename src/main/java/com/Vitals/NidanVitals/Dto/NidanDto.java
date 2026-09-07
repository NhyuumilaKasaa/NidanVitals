package com.Vitals.NidanVitals.Dto;

import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)

public class NidanDto {
    private long pid;
    private String pname;
    private int height;
    private int weight;
    private float bmi;
    private String bmiCategory;
    private int systolic;
    private int diastolic;
}
