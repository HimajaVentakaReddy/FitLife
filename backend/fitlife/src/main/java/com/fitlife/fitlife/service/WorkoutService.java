
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Workout;
import com.fitlife.fitlife.entity.Trainer;
import com.fitlife.fitlife.repository.WorkoutRepository;
import com.fitlife.fitlife.repository.TrainerRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class WorkoutService {

    private final WorkoutRepository workoutRepository;
    private final TrainerRepository trainerRepository;

    public WorkoutService(WorkoutRepository workoutRepository,
                          TrainerRepository trainerRepository) {
        this.workoutRepository = workoutRepository;
        this.trainerRepository = trainerRepository;
    }

    // Add workout
    public Workout addWorkout(Workout workout) {

        if (workout.getName() == null ||
                workout.getName().isBlank()) {
            throw new IllegalArgumentException("Workout name is required");
        }

        if (workout.getDurationMinutes() == null ||
                workout.getDurationMinutes() <= 0) {
            throw new IllegalArgumentException("Invalid workout duration");
        }

        if (workout.getTrainer() == null ||
                workout.getTrainer().getId() == null) {
            throw new IllegalArgumentException("Please select a trainer");
        }

        Trainer trainer = trainerRepository.findById(
                workout.getTrainer().getId()
        ).orElseThrow(() ->
                new IllegalArgumentException("Trainer not found"));

        workout.setTrainer(trainer);

        if (workout.getStatus() == null ||
                workout.getStatus().isBlank()) {
            workout.setStatus("Active");
        }

        return workoutRepository.save(workout);
    }

    // Get all workouts
    public List<Workout> getAllWorkouts() {
        return workoutRepository.findAll();
    }

    // Get workout by ID
    public Workout getWorkoutById(Long id) {
        return workoutRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException("Workout not found"));
    }

    // Update workout
    public Workout updateWorkout(Long id, Workout updatedWorkout) {

        Workout workout = getWorkoutById(id);

        if (updatedWorkout.getName() == null ||
                updatedWorkout.getName().isBlank()) {
            throw new IllegalArgumentException("Workout name is required");
        }

        if (updatedWorkout.getDurationMinutes() == null ||
                updatedWorkout.getDurationMinutes() <= 0) {
            throw new IllegalArgumentException("Invalid workout duration");
        }

        workout.setName(updatedWorkout.getName());
        workout.setDescription(updatedWorkout.getDescription());
        workout.setCategory(updatedWorkout.getCategory());
        workout.setDifficultyLevel(updatedWorkout.getDifficultyLevel());
        workout.setDurationMinutes(updatedWorkout.getDurationMinutes());

        workout.setStatus(
                updatedWorkout.getStatus() == null ||
                updatedWorkout.getStatus().isBlank()
                        ? "Active"
                        : updatedWorkout.getStatus()
        );

        if (updatedWorkout.getTrainer() == null ||
                updatedWorkout.getTrainer().getId() == null) {
            throw new IllegalArgumentException("Please select a trainer");
        }

        Trainer trainer = trainerRepository.findById(
                updatedWorkout.getTrainer().getId()
        ).orElseThrow(() ->
                new IllegalArgumentException("Trainer not found"));

        workout.setTrainer(trainer);

        return workoutRepository.save(workout);
    }

    // Delete workout (Soft Delete)
    public void deleteWorkout(Long id) {
        Workout workout = getWorkoutById(id);
        workout.setStatus("Inactive");
        workoutRepository.save(workout);
    }

    // Filter workouts
    public List<Workout> getByCategory(String category) {
        return workoutRepository.findByCategory(category);
    }

    public List<Workout> getByDifficulty(String difficulty) {
        return workoutRepository.findByDifficultyLevel(difficulty);
    }

    public List<Workout> getByTrainer(Long trainerId) {
        return workoutRepository.findByTrainerId(trainerId);
    }

    // Search workout by name
    public List<Workout> searchWorkout(String name) {
        return workoutRepository.findByNameContainingIgnoreCase(name);
    }
}
