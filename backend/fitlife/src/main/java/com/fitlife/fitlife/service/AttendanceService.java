
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Attendance;
import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.repository.AttendanceRepository;
import com.fitlife.fitlife.repository.MemberRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final MemberRepository memberRepository;

    public AttendanceService(
            AttendanceRepository attendanceRepository,
            MemberRepository memberRepository) {
        this.attendanceRepository = attendanceRepository;
        this.memberRepository = memberRepository;
    }

    public Attendance checkIn(Long memberId) {

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        LocalDate today = LocalDate.now();

        if (attendanceRepository.existsByMemberIdAndAttendanceDate(memberId, today)) {
            throw new RuntimeException("Attendance already marked today");
        }

        Attendance attendance = new Attendance();
        attendance.setMember(member);
        attendance.setAttendanceDate(today);
        attendance.setCheckInTime(LocalTime.now());
        attendance.setStatus("Present");

        return attendanceRepository.save(attendance);
    }

    public Attendance checkOut(Long attendanceId) {

        Attendance attendance = attendanceRepository.findById(attendanceId)
                .orElseThrow(() -> new RuntimeException("Attendance record not found"));

        if (attendance.getCheckOutTime() != null) {
            throw new RuntimeException("Check-out already completed");
        }

        attendance.setCheckOutTime(LocalTime.now());

        return attendanceRepository.save(attendance);
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }

    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Attendance not found"));
    }

    public List<Attendance> getAttendanceByMember(Long memberId) {
        return attendanceRepository.findByMemberId(memberId);
    }

    public List<Attendance> getAttendanceByDate(LocalDate date) {
        return attendanceRepository.findByAttendanceDate(date);
    }

    public List<Attendance> getAttendanceByStatus(String status) {
        return attendanceRepository.findByStatus(status);
    }

    public List<Attendance> getAttendanceBetweenDates(
            LocalDate startDate, LocalDate endDate) {
        return attendanceRepository.findByAttendanceDateBetween(
                startDate, endDate);
    }

    public void deleteAttendance(Long id) {
        attendanceRepository.delete(getAttendanceById(id));
    }
}
