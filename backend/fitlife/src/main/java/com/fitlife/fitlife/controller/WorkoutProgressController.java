
package com.fitlife.fitlife.controller;

import com.fitlife.fitlife.entity.WorkoutProgress;
import com.fitlife.fitlife.service.WorkoutProgressService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/progress")
@CrossOrigin(origins = "*")
public class WorkoutProgressController {

    private final WorkoutProgressService progressService;

    public WorkoutProgressController(WorkoutProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping
    public List<WorkoutProgress> getAllProgress() {
        return progressService.getAllProgress();
    }

    @PostMapping
    public WorkoutProgress addProgress(@RequestBody WorkoutProgress progress) {
        return progressService.addProgress(progress);
    }
}
