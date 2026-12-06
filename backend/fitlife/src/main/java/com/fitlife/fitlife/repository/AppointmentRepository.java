
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    List<Appointment> findByMemberId(Long memberId);

    List<Appointment> findByTrainerId(Long trainerId);

    List<Appointment> findByStatus(String status);

    List<Appointment> findByAppointmentDateTimeBetween(
            LocalDateTime start, LocalDateTime end);

    boolean existsByTrainerIdAndAppointmentDateTimeAndStatusNot(
            Long trainerId, LocalDateTime dateTime, String status);

    boolean existsByMemberIdAndAppointmentDateTimeAndStatusNot(
            Long memberId, LocalDateTime dateTime, String status);
}
