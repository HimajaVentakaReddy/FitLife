
package com.fitlife.fitlife.controller;

import com.fitlife.fitlife.entity.Attendance;
import com.fitlife.fitlife.service.AttendanceService;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PostMapping("/check-in/{memberId}")
    public Attendance checkIn(@PathVariable Long memberId) {
        return attendanceService.checkIn(memberId);
    }

    @PutMapping("/check-out/{id}")
    public Attendance checkOut(@PathVariable Long id) {
        return attendanceService.checkOut(id);
    }

    @GetMapping
    public List<Attendance> getAll() {
        return attendanceService.getAllAttendance();
    }

    @GetMapping("/{id}")
    public Attendance getById(@PathVariable Long id) {
        return attendanceService.getAttendanceById(id);
    }

    @GetMapping("/member/{memberId}")
    public List<Attendance> getByMember(@PathVariable Long memberId) {
        return attendanceService.getAttendanceByMember(memberId);
    }

    @GetMapping("/date/{date}")
    public List<Attendance> getByDate(@PathVariable String date) {
        return attendanceService.getAttendanceByDate(
                LocalDate.parse(date));
    }

    @GetMapping("/status/{status}")
    public List<Attendance> getByStatus(@PathVariable String status) {
        return attendanceService.getAttendanceByStatus(status);
    }

    @GetMapping("/between")
    public List<Attendance> getBetweenDates(
            @RequestParam LocalDate startDate,
            @RequestParam LocalDate endDate) {
        return attendanceService.getAttendanceBetweenDates(
                startDate, endDate);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable Long id) {
        attendanceService.deleteAttendance(id);
        return "Attendance deleted successfully";
    }
}
