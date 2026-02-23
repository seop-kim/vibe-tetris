package com.example.backend.service;

import com.example.backend.model.ScoreRecord;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ScoreService {
    private final List<ScoreRecord> scoreBoard = new ArrayList<>();

    public synchronized void saveScore(ScoreRecord record) {
        if (record.getPlayerName() == null || record.getPlayerName().trim().isEmpty()) {
            throw new IllegalArgumentException("Player name cannot be empty");
        }
        if (record.getScore() < 0) {
            throw new IllegalArgumentException("Score cannot be negative");
        }
        scoreBoard.add(record);
    }

    public List<ScoreRecord> getTopScores(int limit) {
        return scoreBoard.stream()
                .sorted(Comparator.comparingInt(ScoreRecord::getScore).reversed())
                .limit(limit)
                .collect(Collectors.toList());
    }
}
