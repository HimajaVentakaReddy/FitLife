
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Member;
import com.fitlife.fitlife.entity.Notification;
import com.fitlife.fitlife.repository.MemberRepository;
import com.fitlife.fitlife.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final MemberRepository memberRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            MemberRepository memberRepository) {
        this.notificationRepository = notificationRepository;
        this.memberRepository = memberRepository;
    }

    public Notification createNotification(
            Long memberId, String title, String message, String type) {

        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new RuntimeException("Member not found"));

        Notification notification = new Notification();

        notification.setMember(member);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setType(type);
        notification.setRead(false);
        notification.setCreatedAt(LocalDateTime.now());

        return notificationRepository.save(notification);
    }

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification getNotificationById(Long id) {
        return notificationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
    }

    public List<Notification> getNotificationsByMember(Long memberId) {
        return notificationRepository.findByMemberId(memberId);
    }

    public List<Notification> getNotificationsByType(String type) {
        return notificationRepository.findByType(type);
    }

    public List<Notification> getUnreadNotifications(Long memberId) {
        return notificationRepository.findByMemberIdAndRead(memberId, false);
    }

    public long getUnreadCount(Long memberId) {
        return notificationRepository.countByMemberIdAndRead(memberId, false);
    }

    public Notification markAsRead(Long id) {
        Notification notification = getNotificationById(id);
        notification.setRead(true);
        return notificationRepository.save(notification);
    }

    public void deleteNotification(Long id) {
        notificationRepository.delete(getNotificationById(id));
    }
}
