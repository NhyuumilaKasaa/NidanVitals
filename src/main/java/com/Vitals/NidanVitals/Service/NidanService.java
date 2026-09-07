package com.Vitals.NidanVitals.Service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import com.Vitals.NidanVitals.Model.Nidan;
import com.Vitals.NidanVitals.Repository.NidanRepository;

@Service
public class NidanService {
    
    @Autowired
    private NidanRepository nidanRepository;

    public Nidan getPatientByPid(Long pid)
    {
        return nidanRepository.findByPid(pid);
    }
}
