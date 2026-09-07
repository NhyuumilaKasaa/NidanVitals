package com.Vitals.NidanVitals.Controller;

import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.stereotype.Controller;
import org.springframework.beans.factory.annotation.Autowired;

import com.Vitals.NidanVitals.Model.Nidan;
import com.Vitals.NidanVitals.Repository.NidanRepository;

import org.springframework.ui.Model;

@Controller
public class NidanViewController {

    @Autowired
    private NidanRepository nidanRepository;

    @GetMapping("/result")
    public String showOutput(@RequestParam long pid, Model model){ 
        Nidan n = nidanRepository.findByPid(pid);

        if (n == null) {
            model.addAttribute("error", "Patient not found");
            return "nidan";
        }

        model.addAttribute("pid", n.getPid());
        model.addAttribute("pname", n.getPname());
        model.addAttribute("bmi", n.getBmi());
        model.addAttribute("bmiCategory", n.getBmiCategory());
        model.addAttribute("systolic", n.getSystolic());
        model.addAttribute("diastolic", n.getDiastolic());

        return "nidan";
    }
    
}
