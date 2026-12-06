
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.entity.Workout;
import com.fitlife.fitlife.entity.WorkoutProgress;
import com.fitlife.fitlife.repository.MemberRepository;
import com.fitlife.fitlife.repository.WorkoutRepository;
import com.fitlife.fitlife.repository.WorkoutProgressRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class WorkoutProgressService {

    private final WorkoutProgressRepository progressRepository;
    private final MemberRepository memberRepository;
    private final WorkoutRepository workoutRepository;

    public WorkoutProgressService(
            WorkoutProgressRepository progressRepository,
            MemberRepository memberRepository,
            WorkoutRepository workoutRepository) {

        this.progressRepository = progressRepository;
        this.memberRepository = memberRepository;
        this.workoutRepository = workoutRepository;
    }

    public WorkoutProgress addProgress(WorkoutProgress progress) {

        if (progress.getMember() == null ||
                progress.getMember().getId() == null) {
            throw new RuntimeException("Member is required");
        }

        Member member = memberRepository.findById(
                progress.getMember().getId())
                .orElseThrow(() -> new RuntimeException("Member not found"));

        if (progress.getWorkout() != null &&
                progress.getWorkout().getId() != null) {

            Workout workout = workoutRepository.findById(
                    progress.getWorkout().getId())
                    .orElseThrow(() -> new RuntimeException("Workout not found"));

            progress.setWorkout(workout);
        }

        if (progress.getWeight() < 0 ||
                progress.getDurationMinutes() <= 0 ||
                progress.getCaloriesBurned() < 0) {
            throw new RuntimeException("Invalid workout progress values");
        }

        if (progress.getProgressDate() == null) {
            progress.setProgressDate(LocalDate.now());
        }

        if (progress.getProgressDate().isAfter(LocalDate.now())) {
            throw new RuntimeException("Progress date cannot be in the future");
        }

        progress.setMember(member);

        return progressRepository.save(progress);
    }

    public List<WorkoutProgress> getAllProgress() {
        return progressRepository.findAll();
    }

    public WorkoutProgress getProgressById(Long id) {
        return progressRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Progress record not found"));
    }

    public List<WorkoutProgress> getProgressByMember(Long memberId) {
        return progressRepository.findByMemberId(memberId);
    }

    public List<WorkoutProgress> getProgressByWorkout(Long workoutId) {
        return progressRepository.findByWorkoutId(workoutId);
    }

    public List<WorkoutProgress> getProgressByDate(LocalDate date) {
        return progressRepository.findByProgressDate(date);
    }

    public List<WorkoutProgress> getProgressBetweenDates(
            LocalDate startDate, LocalDate endDate) {

        return progressRepository.findByProgressDateBetween(
                startDate, endDate);
    }

    public int getTotalCaloriesBurned(Long memberId) {

        return progressRepository.findByMemberId(memberId)
                .stream()
                .mapToInt(WorkoutProgress::getCaloriesBurned)
                .sum();
    }

    public int getTotalWorkoutMinutes(Long memberId) {

        return progressRepository.findByMemberId(memberId)
                .stream()
                .mapToInt(WorkoutProgress::getDurationMinutes)
                .sum();
    }

    public void deleteProgress(Long id) {
        progressRepository.delete(getProgressById(id));
    }
}
