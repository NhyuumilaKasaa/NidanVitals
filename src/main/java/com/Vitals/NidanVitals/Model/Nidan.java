package com.Vitals.NidanVitals.Model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Column;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

import lombok.Data;

@Entity
@Table(name="Patient")
@Data

public class Nidan {
    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="pid", nullable = false, unique=true)
    private long pid;

    @Column(name="pname")
    private String pname;

    @Column(name="height")
    private int height;

    @Column(name="weight")
    private int weight;

    @Column(name="bmi")
    private float bmi;

    @Column(name="bmiCategory")
    private String bmiCategory;

    @Column(name="systolic")
    private int systolic;

    @Column(name="diastolic")
    private int diastolic;
}
