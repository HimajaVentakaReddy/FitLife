
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.repository.*;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class DashboardService {

    private final MemberRepository memberRepository;
    private final TrainerRepository trainerRepository;
    private final WorkoutRepository workoutRepository;
    private final AppointmentRepository appointmentRepository;
    private final AttendanceRepository attendanceRepository;
    private final MembershipRepository membershipRepository;
    private final PaymentRepository paymentRepository;
    private final ExpenseRepository expenseRepository;

    public DashboardService(
            MemberRepository memberRepository,
            TrainerRepository trainerRepository,
            WorkoutRepository workoutRepository,
            AppointmentRepository appointmentRepository,
            AttendanceRepository attendanceRepository,
            MembershipRepository membershipRepository,
            PaymentRepository paymentRepository,
            ExpenseRepository expenseRepository) {

        this.memberRepository = memberRepository;
        this.trainerRepository = trainerRepository;
        this.workoutRepository = workoutRepository;
        this.appointmentRepository = appointmentRepository;
        this.attendanceRepository = attendanceRepository;
        this.membershipRepository = membershipRepository;
        this.paymentRepository = paymentRepository;
        this.expenseRepository = expenseRepository;
    }

    public long getTotalMembers() {
        return memberRepository.count();
    }

    public long getActiveMembers() {
        return memberRepository.countByStatus("Active");
    }

    public long getTotalTrainers() {
        return trainerRepository.count();
    }

    public long getTotalWorkouts() {
        return workoutRepository.count();
    }

    public long getTotalAppointments() {
        return appointmentRepository.count();
    }

    public long getTodayAttendance() {
        return attendanceRepository
                .findByAttendanceDate(LocalDate.now()).size();
    }

    public long getTotalMemberships() {
        return membershipRepository.count();
    }

    public long getActiveMemberships() {
        return membershipRepository.countByStatus("Active");
    }

    public long getPendingPayments() {
        return paymentRepository.countByStatus("Pending");
    }

    public long getPaidPayments() {
        return paymentRepository.countByStatus("Paid");
    }

    public double getTotalRevenue() {
        return paymentRepository.findByStatus("Paid")
                .stream()
                .mapToDouble(payment -> payment.getAmount())
                .sum();
    }

    public double getTotalExpenses() {
        return expenseRepository.findByStatus("Paid")
                .stream()
                .mapToDouble(expense -> expense.getAmount())
                .sum();
    }

    public double getPendingExpenses() {
        return expenseRepository.findByStatus("Pending")
                .stream()
                .mapToDouble(expense -> expense.getAmount())
                .sum();
    }

    public double getNetProfit() {
        return getTotalRevenue() - getTotalExpenses();
    }
}
