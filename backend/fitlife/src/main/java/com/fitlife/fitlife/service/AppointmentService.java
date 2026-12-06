
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Appointment;
import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.entity.Trainer;
import com.fitlife.fitlife.repository.AppointmentRepository;
import com.fitlife.fitlife.repository.MemberRepository;
import com.fitlife.fitlife.repository.TrainerRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final MemberRepository memberRepository;
    private final TrainerRepository trainerRepository;

    public AppointmentService(
            AppointmentRepository appointmentRepository,
            MemberRepository memberRepository,
            TrainerRepository trainerRepository) {

        this.appointmentRepository = appointmentRepository;
        this.memberRepository = memberRepository;
        this.trainerRepository = trainerRepository;
    }

    public Appointment addAppointment(Appointment appointment) {

        if (appointment.getAppointmentDateTime() == null) {
            throw new RuntimeException("Appointment date and time are required");
        }

        if (appointment.getAppointmentDateTime().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("Appointment must be in the future");
        }

        if (appointment.getMember() == null || appointment.getMember().getId() == null) {
            throw new RuntimeException("Member is required");
        }

        if (appointment.getTrainer() == null || appointment.getTrainer().getId() == null) {
            throw new RuntimeException("Trainer is required");
        }

        Long memberId = appointment.getMember().getId();
        Long trainerId = appointment.getTrainer().getId();
        LocalDateTime dateTime = appointment.getAppointmentDateTime();

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        Trainer trainer = trainerRepository.findById(trainerId)
                .orElseThrow(() -> new RuntimeException("Trainer not found"));

        if (appointmentRepository.existsByTrainerIdAndAppointmentDateTimeAndStatusNot(
                trainerId, dateTime, "Cancelled")) {
            throw new RuntimeException("Trainer already has an appointment at this time");
        }

        if (appointmentRepository.existsByMemberIdAndAppointmentDateTimeAndStatusNot(
                memberId, dateTime, "Cancelled")) {
            throw new RuntimeException("Member already has an appointment at this time");
        }

        appointment.setMember(member);
        appointment.setTrainer(trainer);
        appointment.setStatus("Scheduled");

        return appointmentRepository.save(appointment);
    }

    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    public Appointment getAppointmentById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found"));
    }

    public List<Appointment> getAppointmentsByMember(Long memberId) {
        return appointmentRepository.findByMemberId(memberId);
    }

    public List<Appointment> getAppointmentsByTrainer(Long trainerId) {
        return appointmentRepository.findByTrainerId(trainerId);
    }

    public List<Appointment> getAppointmentsByStatus(String status) {
        return appointmentRepository.findByStatus(status);
    }

    public Appointment cancelAppointment(Long id) {
        Appointment appointment = getAppointmentById(id);
        appointment.setStatus("Cancelled");
        return appointmentRepository.save(appointment);
    }

    public Appointment updateAppointment(Long id, Appointment updatedAppointment) {
        Appointment appointment = getAppointmentById(id);

        if (updatedAppointment.getAppointmentDateTime() != null) {
            appointment.setAppointmentDateTime(
                    updatedAppointment.getAppointmentDateTime());
        }

        if (updatedAppointment.getPurpose() != null) {
            appointment.setPurpose(updatedAppointment.getPurpose());
        }

        if (updatedAppointment.getNotes() != null) {
            appointment.setNotes(updatedAppointment.getNotes());
        }

        return appointmentRepository.save(appointment);
    }

    public void deleteAppointment(Long id) {
        appointmentRepository.delete(getAppointmentById(id));
    }
}
