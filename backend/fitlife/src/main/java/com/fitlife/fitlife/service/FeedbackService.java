
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Feedback;
import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.repository.FeedbackRepository;
import com.fitlife.fitlife.repository.MemberRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final MemberRepository memberRepository;

    public FeedbackService(
            FeedbackRepository feedbackRepository,
            MemberRepository memberRepository) {
        this.feedbackRepository = feedbackRepository;
        this.memberRepository = memberRepository;
    }

    public Feedback addFeedback(Long memberId, Feedback feedback) {

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        if (feedback.getRating() < 1 || feedback.getRating() > 5)
            throw new RuntimeException("Rating must be between 1 and 5");

        if (feedback.getSubject() == null || feedback.getSubject().isBlank())
            throw new RuntimeException("Feedback subject is required");

        feedback.setMember(member);
        feedback.setFeedbackDate(LocalDateTime.now());
        feedback.setStatus("Pending");

        return feedbackRepository.save(feedback);
    }

    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }

    public Feedback getFeedbackById(Long id) {
        return feedbackRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Feedback not found"));
    }

    public List<Feedback> getFeedbackByMember(Long memberId) {
        return feedbackRepository.findByMemberId(memberId);
    }

    public List<Feedback> getFeedbackByRating(int rating) {
        return feedbackRepository.findByRating(rating);
    }

    public List<Feedback> getFeedbackByStatus(String status) {
        return feedbackRepository.findByStatus(status);
    }

    public Feedback updateFeedbackStatus(Long id, String status) {

        Feedback feedback = getFeedbackById(id);

        if (!status.equalsIgnoreCase("Pending")
                && !status.equalsIgnoreCase("Reviewed")) {
            throw new RuntimeException("Invalid feedback status");
        }

        feedback.setStatus(status);
        return feedbackRepository.save(feedback);
    }

    public double getAverageRating() {

        List<Feedback> feedbackList = feedbackRepository.findAll();

        if (feedbackList.isEmpty()) {
            return 0;
        }

        return feedbackList.stream()
                .mapToInt(Feedback::getRating)
                .average()
                .orElse(0);
    }

    public void deleteFeedback(Long id) {
        feedbackRepository.delete(getFeedbackById(id));
    }
}
