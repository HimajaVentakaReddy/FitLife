
package com.fitlife.fitlife.controller;

import com.fitlife.fitlife.service.DashboardService;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.LinkedHashMap;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public Map<String, Object> getDashboard() {

        Map<String, Object> dashboard = new LinkedHashMap<>();

        dashboard.put("totalMembers", dashboardService.getTotalMembers());
        dashboard.put("activeMembers", dashboardService.getActiveMembers());
        dashboard.put("totalTrainers", dashboardService.getTotalTrainers());
        dashboard.put("totalWorkouts", dashboardService.getTotalWorkouts());
        dashboard.put("totalAppointments", dashboardService.getTotalAppointments());
        dashboard.put("todayAttendance", dashboardService.getTodayAttendance());
        dashboard.put("totalMemberships", dashboardService.getTotalMemberships());
        dashboard.put("activeMemberships", dashboardService.getActiveMemberships());
        dashboard.put("pendingPayments", dashboardService.getPendingPayments());
        dashboard.put("paidPayments", dashboardService.getPaidPayments());
        dashboard.put("totalRevenue", dashboardService.getTotalRevenue());
        dashboard.put("totalExpenses", dashboardService.getTotalExpenses());
        dashboard.put("pendingExpenses", dashboardService.getPendingExpenses());
        dashboard.put("netProfit", dashboardService.getNetProfit());

        return dashboard;
    }
}
