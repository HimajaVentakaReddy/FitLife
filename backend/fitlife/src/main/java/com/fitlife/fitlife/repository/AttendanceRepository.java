
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    List<Attendance> findByMemberId(Long memberId);

    List<Attendance> findByAttendanceDate(LocalDate date);

    List<Attendance> findByStatus(String status);

    List<Attendance> findByAttendanceDateBetween(
            LocalDate startDate, LocalDate endDate);

    boolean existsByMemberIdAndAttendanceDate(Long memberId, LocalDate date);
}
