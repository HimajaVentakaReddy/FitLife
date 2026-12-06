
package com.fitlife.fitlife.repository;

import com.fitlife.fitlife.entity.Announcement;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface AnnouncementRepository extends JpaRepository<Announcement, Long> {

    List<Announcement> findByCategory(String category);

    List<Announcement> findByStatus(String status);

    List<Announcement> findByPublishDateBetween(
            LocalDateTime start, LocalDateTime end);

    List<Announcement> findByExpiryDateBefore(LocalDateTime date);

    List<Announcement> findByTitleContainingIgnoreCase(String title);
}
