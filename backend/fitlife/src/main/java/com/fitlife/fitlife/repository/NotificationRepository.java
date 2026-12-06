
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    List<Notification> findByMemberId(Long memberId);

    List<Notification> findByType(String type);

    List<Notification> findByRead(boolean isRead);

    List<Notification> findByMemberIdAndRead(
            Long memberId, boolean isRead);

    long countByMemberIdAndRead(Long memberId, boolean isRead);
}
