
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.entity.Workout;
import com.fitlife.fitlife.entity.WorkoutProgress;

import com.fitlife.fitlife.repository.MemberRepository;
import com.fitlife.fitlife.repository.WorkoutRepository;
import com.fitlife.fitlife.repository.WorkoutProgressRepository;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class WorkoutProgressServiceTests {

    @Mock
    private WorkoutProgressRepository progressRepository;

    @Mock
    private MemberRepository memberRepository;

    @Mock
    private WorkoutRepository workoutRepository;

    @InjectMocks
    private WorkoutProgressService progressService;

    private Member createMember() {
        Member member = new Member();
        member.setId(1L);
        member.setName("Test Member");
        member.setEmail("test@fitlife.com");
        return member;
    }

    private Workout createWorkout() {
        Workout workout = new Workout();
        workout.setId(1L);
        workout.setName("Full Body Strength");
        return workout;
    }

    private WorkoutProgress createProgress() {
        WorkoutProgress progress = new WorkoutProgress();

        progress.setMember(createMember());
        progress.setWorkout(createWorkout());
        progress.setWeight(70.0);
        progress.setDurationMinutes(45);
        progress.setCaloriesBurned(300);
        progress.setProgressDate(LocalDate.now());

        return progress;
    }

    @Test
    void testAddProgressSuccessfully() {

        WorkoutProgress progress = createProgress();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        when(workoutRepository.findById(1L))
                .thenReturn(Optional.of(createWorkout()));

        when(progressRepository.save(progress))
                .thenReturn(progress);

        WorkoutProgress result =
                progressService.addProgress(progress);

        assertNotNull(result);
        assertEquals(300, result.getCaloriesBurned());

        verify(progressRepository).save(progress);
    }

    @Test
    void testAddProgressWithoutDate() {

        WorkoutProgress progress = createProgress();
        progress.setProgressDate(null);

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        when(workoutRepository.findById(1L))
                .thenReturn(Optional.of(createWorkout()));

        when(progressRepository.save(progress))
                .thenReturn(progress);

        WorkoutProgress result =
                progressService.addProgress(progress);

        assertEquals(LocalDate.now(), result.getProgressDate());
    }

    @Test
    void testAddProgressWithoutMember() {

        WorkoutProgress progress = createProgress();
        progress.setMember(null);

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testAddProgressWithMemberWithoutId() {

        WorkoutProgress progress = createProgress();

        Member member = new Member();
        progress.setMember(member);

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testAddProgressWithInvalidMember() {

        WorkoutProgress progress = createProgress();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testAddProgressWithInvalidWorkout() {

        WorkoutProgress progress = createProgress();

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        when(workoutRepository.findById(1L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testAddProgressWithNegativeWeight() {

        WorkoutProgress progress = createProgress();
        progress.setWeight(-5.0);

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testAddProgressWithInvalidDuration() {

        WorkoutProgress progress = createProgress();
        progress.setDurationMinutes(0);

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testAddProgressWithNegativeCalories() {

        WorkoutProgress progress = createProgress();
        progress.setCaloriesBurned(-100);

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testAddProgressWithFutureDate() {

        WorkoutProgress progress = createProgress();
        progress.setProgressDate(LocalDate.now().plusDays(1));

        when(memberRepository.findById(1L))
                .thenReturn(Optional.of(createMember()));

        assertThrows(RuntimeException.class,
                () -> progressService.addProgress(progress));
    }

    @Test
    void testGetAllProgress() {

        List<WorkoutProgress> records =
                List.of(createProgress());

        when(progressRepository.findAll()).thenReturn(records);

        List<WorkoutProgress> result =
                progressService.getAllProgress();

        assertEquals(1, result.size());
    }

    @Test
    void testGetProgressById() {

        WorkoutProgress progress = createProgress();

        when(progressRepository.findById(1L))
                .thenReturn(Optional.of(progress));

        WorkoutProgress result =
                progressService.getProgressById(1L);

        assertEquals(300, result.getCaloriesBurned());
    }

    @Test
    void testGetProgressByInvalidId() {

        when(progressRepository.findById(99L))
                .thenReturn(Optional.empty());

        assertThrows(RuntimeException.class,
                () -> progressService.getProgressById(99L));
    }

    @Test
    void testGetProgressByMember() {

        when(progressRepository.findByMemberId(1L))
                .thenReturn(List.of(createProgress()));

        List<WorkoutProgress> result =
                progressService.getProgressByMember(1L);

        assertEquals(1, result.size());
    }

    @Test
    void testGetProgressByWorkout() {

        when(progressRepository.findByWorkoutId(1L))
                .thenReturn(List.of(createProgress()));

        List<WorkoutProgress> result =
                progressService.getProgressByWorkout(1L);

        assertEquals(1, result.size());
    }

    @Test
    void testGetProgressByDate() {

        LocalDate today = LocalDate.now();

        when(progressRepository.findByProgressDate(today))
                .thenReturn(List.of(createProgress()));

        List<WorkoutProgress> result =
                progressService.getProgressByDate(today);

        assertEquals(1, result.size());
    }

    @Test
    void testGetProgressBetweenDates() {

        LocalDate start = LocalDate.now().minusDays(7);
        LocalDate end = LocalDate.now();

        when(progressRepository.findByProgressDateBetween(start, end))
                .thenReturn(List.of(createProgress()));

        List<WorkoutProgress> result =
                progressService.getProgressBetweenDates(start, end);

        assertEquals(1, result.size());
    }

    @Test
    void testGetTotalCaloriesBurned() {

        WorkoutProgress first = createProgress();
        first.setCaloriesBurned(300);

        WorkoutProgress second = createProgress();
        second.setCaloriesBurned(200);

        when(progressRepository.findByMemberId(1L))
                .thenReturn(List.of(first, second));

        int total = progressService.getTotalCaloriesBurned(1L);

        assertEquals(500, total);
    }

    @Test
    void testGetTotalWorkoutMinutes() {

        WorkoutProgress first = createProgress();
        first.setDurationMinutes(45);

        WorkoutProgress second = createProgress();
        second.setDurationMinutes(30);

        when(progressRepository.findByMemberId(1L))
                .thenReturn(List.of(first, second));

        int total = progressService.getTotalWorkoutMinutes(1L);

        assertEquals(75, total);
    }

    @Test
    void testDeleteProgress() {

        WorkoutProgress progress = createProgress();

        when(progressRepository.findById(1L))
                .thenReturn(Optional.of(progress));

        progressService.deleteProgress(1L);

        verify(progressRepository).delete(progress);
    }
}
