package com.example.backend.service;

import com.example.backend.model.ScoreRecord;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class ScoreServiceTest {

    private ScoreService scoreService;

    @BeforeEach
    void setUp() {
        scoreService = new ScoreService();
    }

    @Test
    void saveScore_shouldAddRecord() {
        ScoreRecord record = new ScoreRecord("TestPlayer", 100);
        scoreService.saveScore(record);
        
        List<ScoreRecord> topScores = scoreService.getTopScores(1);
        assertEquals(1, topScores.size());
        assertEquals("TestPlayer", topScores.get(0).getPlayerName());
        assertEquals(100, topScores.get(0).getScore());
    }

    @Test
    void saveScore_withEmptyName_shouldThrowException() {
        ScoreRecord record = new ScoreRecord("", 100);
        assertThrows(IllegalArgumentException.class, () -> scoreService.saveScore(record));
    }

    @Test
    void getTopScores_shouldReturnSortedScores() {
        scoreService.saveScore(new ScoreRecord("Player1", 100));
        scoreService.saveScore(new ScoreRecord("Player2", 500));
        scoreService.saveScore(new ScoreRecord("Player3", 300));

        List<ScoreRecord> topScores = scoreService.getTopScores(5);
        assertEquals(3, topScores.size());
        assertEquals("Player2", topScores.get(0).getPlayerName()); // 500
        assertEquals("Player3", topScores.get(1).getPlayerName()); // 300
        assertEquals("Player1", topScores.get(2).getPlayerName()); // 100
    }

    @Test
    void getTopScores_shouldLimitResults() {
        for (int i = 1; i <= 10; i++) {
            scoreService.saveScore(new ScoreRecord("Player" + i, i * 10));
        }

        List<ScoreRecord> topScores = scoreService.getTopScores(5);
        assertEquals(5, topScores.size());
        assertEquals(100, topScores.get(0).getScore());
    }

    @Test
    void saveScore_withNegativeScore_shouldThrowException() {
        ScoreRecord record = new ScoreRecord("Test", -10);
        assertThrows(IllegalArgumentException.class, () -> scoreService.saveScore(record));
    }

    @Test
    void saveScore_shouldBeThreadSafe() throws InterruptedException {
        int threadCount = 100;
        Thread[] threads = new Thread[threadCount];
        for (int i = 0; i < threadCount; i++) {
            final int score = i;
            threads[i] = new Thread(() -> {
                scoreService.saveScore(new ScoreRecord("User" + score, score));
            });
            threads[i].start();
        }

        for (int i = 0; i < threadCount; i++) {
            threads[i].join();
        }

        assertEquals(threadCount, scoreService.getTopScores(threadCount + 1).size());
    }
}
