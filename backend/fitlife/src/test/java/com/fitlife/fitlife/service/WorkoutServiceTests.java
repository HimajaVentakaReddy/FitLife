
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Workout;
import com.fitlife.fitlife.entity.Trainer;
import com.fitlife.fitlife.repository.WorkoutRepository;
import com.fitlife.fitlife.repository.TrainerRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WorkoutServiceTests {

    @Mock
    private WorkoutRepository workoutRepository;

    @Mock
    private TrainerRepository trainerRepository;

    @InjectMocks
    private WorkoutService workoutService;

    private Workout createWorkout() {
        Workout workout = new Workout();
        workout.setName("Full Body Strength");
        workout.setDescription("Complete body workout");
        workout.setCategory("Strength");
        workout.setDifficultyLevel("Intermediate");
        workout.setDurationMinutes(45);
        workout.setStatus("Active");
        return workout;
    }

    private Trainer createTrainer() {
        Trainer trainer = new Trainer();
        trainer.setId(1L);
        trainer.setName("Vikram Sharma");
        trainer.setEmail("vikram@fitlife.com");
        return trainer;
    }

    @Test
    void testAddWorkoutSuccessfully() {
        Workout workout = createWorkout();
        workout.setStatus("");

        when(workoutRepository.save(workout)).thenReturn(workout);

        Workout result = workoutService.addWorkout(workout);

        assertNotNull(result);
        assertEquals("Full Body Strength", result.getName());
        assertEquals("Active", result.getStatus());
        verify(workoutRepository).save(workout);
    }

    @Test
    void testAddWorkoutWithTrainer() {
        Workout workout = createWorkout();
        Trainer trainer = createTrainer();
        workout.setTrainer(trainer);

        when(trainerRepository.findById(1L)).thenReturn(Optional.of(trainer));
        when(workoutRepository.save(workout)).thenReturn(workout);

        Workout result = workoutService.addWorkout(workout);

        assertNotNull(result);
        assertEquals("Vikram Sharma", result.getTrainer().getName());
    }

    @Test
    void testAddWorkoutWithInvalidTrainer() {
        Workout workout = createWorkout();
        workout.setTrainer(createTrainer());

        when(trainerRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> workoutService.addWorkout(workout));

        verify(workoutRepository, never()).save(any());
    }

    @Test
    void testAddWorkoutWithoutName() {
        Workout workout = createWorkout();
        workout.setName("");

        assertThrows(IllegalArgumentException.class,
                () -> workoutService.addWorkout(workout));
    }

    @Test
    void testAddWorkoutWithInvalidDuration() {
        Workout workout = createWorkout();
        workout.setDurationMinutes(0);

        assertThrows(IllegalArgumentException.class,
                () -> workoutService.addWorkout(workout));
    }

    @Test
    void testGetAllWorkouts() {
        List<Workout> workouts = List.of(createWorkout());
        when(workoutRepository.findAll()).thenReturn(workouts);

        List<Workout> result = workoutService.getAllWorkouts();

        assertEquals(1, result.size());
    }

    @Test
    void testGetWorkoutById() {
        Workout workout = createWorkout();
        when(workoutRepository.findById(1L)).thenReturn(Optional.of(workout));

        Workout result = workoutService.getWorkoutById(1L);

        assertEquals("Full Body Strength", result.getName());
    }

    @Test
    void testGetWorkoutByInvalidId() {
        when(workoutRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> workoutService.getWorkoutById(99L));
    }

    @Test
    void testUpdateWorkout() {
        Workout existingWorkout = createWorkout();
        Workout updatedWorkout = createWorkout();
        updatedWorkout.setName("Power Yoga");
        updatedWorkout.setCategory("Yoga");

        when(workoutRepository.findById(1L)).thenReturn(Optional.of(existingWorkout));
        when(workoutRepository.save(existingWorkout)).thenReturn(existingWorkout);

        Workout result = workoutService.updateWorkout(1L, updatedWorkout);

        assertEquals("Power Yoga", result.getName());
        assertEquals("Yoga", result.getCategory());
    }

    @Test
    void testUpdateWorkoutWithTrainer() {
        Workout existingWorkout = createWorkout();
        Workout updatedWorkout = createWorkout();
        Trainer trainer = createTrainer();
        updatedWorkout.setTrainer(trainer);

        when(workoutRepository.findById(1L)).thenReturn(Optional.of(existingWorkout));
        when(trainerRepository.findById(1L)).thenReturn(Optional.of(trainer));
        when(workoutRepository.save(existingWorkout)).thenReturn(existingWorkout);

        Workout result = workoutService.updateWorkout(1L, updatedWorkout);

        assertEquals("Vikram Sharma", result.getTrainer().getName());
    }

    @Test
    void testDeleteWorkout() {
        Workout workout = createWorkout();
        when(workoutRepository.findById(1L)).thenReturn(Optional.of(workout));

        workoutService.deleteWorkout(1L);

        assertEquals("Inactive", workout.getStatus());
        verify(workoutRepository).save(workout);
        verify(workoutRepository, never()).delete(any());
    }

    @Test
    void testGetWorkoutsByCategory() {
        List<Workout> workouts = List.of(createWorkout());
        when(workoutRepository.findByCategory("Strength")).thenReturn(workouts);

        List<Workout> result = workoutService.getByCategory("Strength");

        assertEquals(1, result.size());
    }

    @Test
    void testGetWorkoutsByDifficulty() {
        List<Workout> workouts = List.of(createWorkout());
        when(workoutRepository.findByDifficultyLevel("Intermediate")).thenReturn(workouts);

        List<Workout> result = workoutService.getByDifficulty("Intermediate");

        assertEquals(1, result.size());
    }

    @Test
    void testGetWorkoutsByTrainer() {
        List<Workout> workouts = List.of(createWorkout());
        when(workoutRepository.findByTrainerId(1L)).thenReturn(workouts);

        List<Workout> result = workoutService.getByTrainer(1L);

        assertEquals(1, result.size());
    }

    @Test
    void testSearchWorkoutByName() {
        List<Workout> workouts = List.of(createWorkout());
        when(workoutRepository.findByNameContainingIgnoreCase("Full")).thenReturn(workouts);

        List<Workout> result = workoutService.searchWorkout("Full");

        assertEquals(1, result.size());
    }
}
