package com.example.backend.controller;

import com.example.backend.model.ScoreRecord;
import com.example.backend.service.ScoreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/scores")
@CrossOrigin(origins = "http://localhost:3000")
public class ScoreController {

    private final ScoreService scoreService;

    @Autowired
    public ScoreController(ScoreService scoreService) {
        this.scoreService = scoreService;
    }

    @PostMapping
    public void saveScore(@RequestBody ScoreRecord record) {
        scoreService.saveScore(record);
    }

    @GetMapping
    public List<ScoreRecord> getTopScores() {
        return scoreService.getTopScores(5);
    }
}
