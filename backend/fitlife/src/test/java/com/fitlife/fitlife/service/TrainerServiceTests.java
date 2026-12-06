
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Trainer;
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
class TrainerServiceTests {

    @Mock
    private TrainerRepository trainerRepository;

    @InjectMocks
    private TrainerService trainerService;

    private Trainer createTrainer() {
        Trainer trainer = new Trainer();
        trainer.setName("Vikram Sharma");
        trainer.setEmail("vikram@fitlife.com");
        trainer.setPhone("9876543210");
        trainer.setSpecialization("Strength Training");
        trainer.setExperienceYears(5);
        trainer.setStatus("Active");
        return trainer;
    }

    @Test
    void testAddTrainerSuccessfully() {
        Trainer trainer = createTrainer();
        trainer.setStatus("");

        when(trainerRepository.existsByEmail(trainer.getEmail())).thenReturn(false);
        when(trainerRepository.save(trainer)).thenReturn(trainer);

        Trainer result = trainerService.addTrainer(trainer);

        assertNotNull(result);
        assertEquals("Vikram Sharma", result.getName());
        assertEquals("Active", result.getStatus());
        verify(trainerRepository).save(trainer);
    }

    @Test
    void testAddTrainerWithDuplicateEmail() {
        Trainer trainer = createTrainer();
        when(trainerRepository.existsByEmail(trainer.getEmail())).thenReturn(true);

        assertThrows(IllegalArgumentException.class,
                () -> trainerService.addTrainer(trainer));
        verify(trainerRepository, never()).save(any());
    }

    @Test
    void testAddTrainerWithoutName() {
        Trainer trainer = createTrainer();
        trainer.setName("");

        assertThrows(IllegalArgumentException.class,
                () -> trainerService.addTrainer(trainer));
    }

    @Test
    void testAddTrainerWithoutEmail() {
        Trainer trainer = createTrainer();
        trainer.setEmail("");

        assertThrows(IllegalArgumentException.class,
                () -> trainerService.addTrainer(trainer));
    }

    @Test
    void testAddTrainerWithNegativeExperience() {
        Trainer trainer = createTrainer();
        trainer.setExperienceYears(-1);

        when(trainerRepository.existsByEmail(trainer.getEmail())).thenReturn(false);

        assertThrows(IllegalArgumentException.class,
                () -> trainerService.addTrainer(trainer));
    }

    @Test
    void testGetAllTrainers() {
        List<Trainer> trainers = List.of(createTrainer());
        when(trainerRepository.findAll()).thenReturn(trainers);

        List<Trainer> result = trainerService.getAllTrainers();

        assertEquals(1, result.size());
    }

    @Test
    void testGetTrainerById() {
        Trainer trainer = createTrainer();
        when(trainerRepository.findById(1L)).thenReturn(Optional.of(trainer));

        Trainer result = trainerService.getTrainerById(1L);

        assertEquals("Vikram Sharma", result.getName());
    }

    @Test
    void testGetTrainerByInvalidId() {
        when(trainerRepository.findById(99L)).thenReturn(Optional.empty());

        assertThrows(IllegalArgumentException.class,
                () -> trainerService.getTrainerById(99L));
    }

    @Test
    void testDeleteTrainer() {
        Trainer trainer = createTrainer();
        when(trainerRepository.findById(1L)).thenReturn(Optional.of(trainer));

        trainerService.deleteTrainer(1L);

        assertEquals("Inactive", trainer.getStatus());
        verify(trainerRepository).save(trainer);
        verify(trainerRepository, never()).delete(any());
    }

    @Test
    void testGetTrainersBySpecialization() {
        List<Trainer> trainers = List.of(createTrainer());
        when(trainerRepository.findBySpecialization("Strength Training"))
                .thenReturn(trainers);

        List<Trainer> result = trainerService.getBySpecialization("Strength Training");

        assertEquals(1, result.size());
    }

    @Test
    void testGetTrainersByStatus() {
        List<Trainer> trainers = List.of(createTrainer());
        when(trainerRepository.findByStatus("Active")).thenReturn(trainers);

        List<Trainer> result = trainerService.getByStatus("Active");

        assertEquals(1, result.size());
    }
}
