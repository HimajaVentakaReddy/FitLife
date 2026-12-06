
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Trainer;
import com.fitlife.fitlife.repository.TrainerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TrainerService {

    private final TrainerRepository trainerRepository;

    public TrainerService(TrainerRepository trainerRepository) {
        this.trainerRepository = trainerRepository;
    }

    // Add trainer
    public Trainer addTrainer(Trainer trainer) {

        if (trainer.getName() == null || trainer.getName().isBlank()) {
            throw new IllegalArgumentException("Trainer name is required");
        }

        if (trainer.getEmail() == null || trainer.getEmail().isBlank()) {
            throw new IllegalArgumentException("Email is required");
        }

        if (trainerRepository.existsByEmail(trainer.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        if (trainer.getExperienceYears() < 0) {
            throw new IllegalArgumentException("Invalid experience");
        }

        if (trainer.getStatus() == null || trainer.getStatus().isBlank()) {
            trainer.setStatus("Active");
        }

        return trainerRepository.save(trainer);
    }

    // Get all trainers
    public List<Trainer> getAllTrainers() {
        return trainerRepository.findAll();
    }

    // Get trainer by ID
    public Trainer getTrainerById(Long id) {
        return trainerRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Trainer not found"));
    }

    // Update trainer
    public Trainer updateTrainer(Long id, Trainer updatedTrainer) {

        Trainer trainer = getTrainerById(id);

        if (updatedTrainer.getEmail() != null &&
                !updatedTrainer.getEmail().equals(trainer.getEmail()) &&
                trainerRepository.existsByEmail(updatedTrainer.getEmail())) {
            throw new IllegalArgumentException("Email already registered");
        }

        trainer.setName(updatedTrainer.getName());
        trainer.setEmail(updatedTrainer.getEmail());
        trainer.setPhone(updatedTrainer.getPhone());
        trainer.setSpecialization(updatedTrainer.getSpecialization());
        trainer.setExperienceYears(updatedTrainer.getExperienceYears());
        trainer.setStatus(updatedTrainer.getStatus());

        return trainerRepository.save(trainer);
    }

    // Delete trainer (Soft Delete)
    public void deleteTrainer(Long id) {
        Trainer trainer = getTrainerById(id);
        trainer.setStatus("Inactive");
        trainerRepository.save(trainer);
    }

    // Filter by specialization
    public List<Trainer> getBySpecialization(String specialization) {
        return trainerRepository.findBySpecialization(specialization);
    }

    // Filter by status
    public List<Trainer> getByStatus(String status) {
        return trainerRepository.findByStatus(status);
    }
}
