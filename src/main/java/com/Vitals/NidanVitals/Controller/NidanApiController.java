package com.Vitals.NidanVitals.Controller;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.beans.factory.annotation.Autowired;

import java.util.List;

import com.Vitals.NidanVitals.Model.Nidan;
import com.Vitals.NidanVitals.Repository.NidanRepository;
import com.Vitals.NidanVitals.Service.NidanService;


@RestController
@RequestMapping("/api")
public class NidanApiController {

    @Autowired
    private NidanRepository nidanRepository;

    @Autowired
    private NidanService nidanService;

    @PostMapping("/patient")
    public String patient(
        @RequestParam String pname,
        @RequestParam int height,
        @RequestParam int weight,
        @RequestParam float bmi,
        @RequestParam String bmiCategory,
        @RequestParam int systolic,
        @RequestParam int diastolic
    ){
        Nidan nidan = new Nidan();
        nidan.setPname(pname);
        nidan.setHeight(height);
        nidan.setWeight(weight);
        nidan.setBmi(bmi);
        nidan.setBmiCategory(bmiCategory);
        nidan.setSystolic(systolic);
        nidan.setDiastolic(diastolic);

        nidanRepository.save(nidan);

        return "Added successfully";
    }
    
    // Find patients by their pateint ID.

    @GetMapping("/patient/{pid}")
    public ResponseEntity<Nidan> getPatientByPid(@PathVariable Long pid)
    {
        Nidan nidan=nidanService.getPatientByPid(pid);
        return ResponseEntity.ok(nidan);
    }

    @GetMapping("/patients")
    public List<Nidan> getAllPatients() {
    return nidanRepository.findAll();
}

}