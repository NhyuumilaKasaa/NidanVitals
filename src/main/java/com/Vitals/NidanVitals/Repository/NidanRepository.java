package com.Vitals.NidanVitals.Repository;

import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

import com.Vitals.NidanVitals.Model.Nidan;

@Repository
public interface NidanRepository extends JpaRepository<Nidan, Long> {
    Nidan findByPid(Long pid);
}
