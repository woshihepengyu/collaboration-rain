package com.oa.rain.repository;

import com.oa.rain.entity.CollaborationEvent;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CollaborationEventRepository extends JpaRepository<CollaborationEvent, Long> {
    List<CollaborationEvent> findByEventTimeAfter(LocalDateTime time);

    List<CollaborationEvent> findByEventType(String eventType);

    @Query("SELECT e FROM CollaborationEvent e ORDER BY e.eventTime DESC")
    List<CollaborationEvent> findAllOrderByTime();

    @Query("SELECT DISTINCT e.fromDepartment FROM CollaborationEvent e")
    List<String> findAllDepartments();
}
