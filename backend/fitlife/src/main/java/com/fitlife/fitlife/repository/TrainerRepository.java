
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Trainer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TrainerRepository extends JpaRepository<Trainer, Long> {

    Optional<Trainer> findByEmail(String email);

    List<Trainer> findBySpecialization(String specialization);

    List<Trainer> findByStatus(String status);

    boolean existsByEmail(String email);
}
