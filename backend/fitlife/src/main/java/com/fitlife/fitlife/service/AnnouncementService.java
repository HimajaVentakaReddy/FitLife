
package com.fitlife.fitlife.service;

import com.fitlife.fitlife.entity.Announcement;
import com.fitlife.fitlife.repository.AnnouncementRepository;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Scheduled;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AnnouncementService {

    private final AnnouncementRepository announcementRepository;

    public AnnouncementService(AnnouncementRepository announcementRepository) {
        this.announcementRepository = announcementRepository;
    }

    public Announcement addAnnouncement(Announcement announcement) {

        if (announcement.getTitle() == null
                || announcement.getTitle().isBlank())
            throw new RuntimeException("Announcement title is required");

        if (announcement.getMessage() == null
                || announcement.getMessage().isBlank())
            throw new RuntimeException("Announcement message is required");

        if (announcement.getPublishDate() == null)
            announcement.setPublishDate(LocalDateTime.now());

        if (announcement.getExpiryDate() != null
                && !announcement.getExpiryDate()
                .isAfter(announcement.getPublishDate())) {
            throw new RuntimeException("Expiry date must be after publish date");
        }

        if (announcement.getStatus() == null
                || announcement.getStatus().isBlank())
            announcement.setStatus("Active");

        return announcementRepository.save(announcement);
    }

    public List<Announcement> getAllAnnouncements() {
        return announcementRepository.findAll();
    }

    public Announcement getAnnouncementById(Long id) {
        return announcementRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Announcement not found"));
    }

    public List<Announcement> getByCategory(String category) {
        return announcementRepository.findByCategory(category);
    }

    public List<Announcement> getByStatus(String status) {
        return announcementRepository.findByStatus(status);
    }

    public List<Announcement> searchAnnouncements(String title) {
        return announcementRepository.findByTitleContainingIgnoreCase(title);
    }

    public Announcement updateAnnouncement(Long id, Announcement updated) {

        Announcement announcement = getAnnouncementById(id);

        announcement.setTitle(updated.getTitle());
        announcement.setMessage(updated.getMessage());
        announcement.setCategory(updated.getCategory());
        announcement.setExpiryDate(updated.getExpiryDate());
        announcement.setStatus(updated.getStatus());

        return announcementRepository.save(announcement);
    }

    @Scheduled(cron = "0 0 0 * * *")
    public void expireAnnouncements() {

        List<Announcement> expired = announcementRepository
                .findByExpiryDateBefore(LocalDateTime.now());

        for (Announcement announcement : expired) {
            announcement.setStatus("Expired");
            announcementRepository.save(announcement);
        }
    }

    public void deleteAnnouncement(Long id) {
        announcementRepository.delete(getAnnouncementById(id));
    }
}
