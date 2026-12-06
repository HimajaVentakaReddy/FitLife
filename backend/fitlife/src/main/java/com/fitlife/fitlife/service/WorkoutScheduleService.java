
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.*;
import com.fitlife.fitlife.repository.*;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class WorkoutScheduleService {

    private final WorkoutScheduleRepository scheduleRepository;
    private final MemberRepository memberRepository;
    private final TrainerRepository trainerRepository;
    private final WorkoutRepository workoutRepository;

    public WorkoutScheduleService(
            WorkoutScheduleRepository scheduleRepository,
            MemberRepository memberRepository,
            TrainerRepository trainerRepository,
            WorkoutRepository workoutRepository) {

        this.scheduleRepository = scheduleRepository;
        this.memberRepository = memberRepository;
        this.trainerRepository = trainerRepository;
        this.workoutRepository = workoutRepository;
    }

    public WorkoutSchedule addSchedule(
            Long memberId, Long trainerId,
            Long workoutId, WorkoutSchedule schedule) {

        if (schedule.getScheduleDate() == null
                || schedule.getStartTime() == null
                || schedule.getEndTime() == null) {
            throw new RuntimeException("Date and timings are required");
        }

        if (schedule.getScheduleDate().isBefore(LocalDate.now()))
            throw new RuntimeException("Past dates are not allowed");

        if (!schedule.getEndTime().isAfter(schedule.getStartTime()))
            throw new RuntimeException("Invalid workout timing");

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        Trainer trainer = trainerRepository.findById(trainerId)
                .orElseThrow(() -> new RuntimeException("Trainer not found"));

        if (!trainer.getStatus().equalsIgnoreCase("Active"))
            throw new RuntimeException("Trainer is not active");

        if (scheduleRepository.findByTrainerId(trainerId).stream()
                .anyMatch(s -> !s.getStatus().equalsIgnoreCase("Cancelled")
                        && s.getScheduleDate().equals(schedule.getScheduleDate())
                        && schedule.getStartTime().isBefore(s.getEndTime())
                        && schedule.getEndTime().isAfter(s.getStartTime()))) {
            throw new RuntimeException("Trainer already has a session at this time");
        }

        if (scheduleRepository.findByMemberId(memberId).stream()
                .anyMatch(s -> !s.getStatus().equalsIgnoreCase("Cancelled")
                        && s.getScheduleDate().equals(schedule.getScheduleDate())
                        && schedule.getStartTime().isBefore(s.getEndTime())
                        && schedule.getEndTime().isAfter(s.getStartTime()))) {
            throw new RuntimeException("Member already has a session at this time");
        }

        schedule.setMember(member);
        schedule.setTrainer(trainer);

        if (workoutId != null) {
            Workout workout = workoutRepository.findById(workoutId)
                    .orElseThrow(() -> new RuntimeException("Workout not found"));
            schedule.setWorkout(workout);
        }

        schedule.setStatus("Scheduled");

        return scheduleRepository.save(schedule);
    }

    public List<WorkoutSchedule> getAllSchedules() {
        return scheduleRepository.findAll();
    }

    public WorkoutSchedule getScheduleById(Long id) {
        return scheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));
    }

    public List<WorkoutSchedule> getMemberSchedules(Long memberId) {
        return scheduleRepository.findByMemberId(memberId);
    }

    public List<WorkoutSchedule> getTrainerSchedules(Long trainerId) {
        return scheduleRepository.findByTrainerId(trainerId);
    }

    public List<WorkoutSchedule> getSchedulesByDate(LocalDate date) {
        return scheduleRepository.findByScheduleDate(date);
    }

    public List<WorkoutSchedule> getSchedulesByStatus(String status) {
        return scheduleRepository.findByStatus(status);
    }

    public WorkoutSchedule updateScheduleStatus(Long id, String status) {

        if (!List.of("Scheduled", "Completed", "Cancelled")
                .contains(status)) {
            throw new RuntimeException("Invalid schedule status");
        }

        WorkoutSchedule schedule = getScheduleById(id);
        schedule.setStatus(status);

        return scheduleRepository.save(schedule);
    }

    public void deleteSchedule(Long id) {
        scheduleRepository.delete(getScheduleById(id));
    }
}
