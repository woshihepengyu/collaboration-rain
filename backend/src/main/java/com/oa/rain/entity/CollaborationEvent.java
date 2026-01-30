package com.oa.rain.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "collaboration_events")
@Data
public class CollaborationEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "from_employee_id", nullable = false)
    private Long fromEmployeeId;

    @Column(name = "from_employee_name", nullable = false, length = 100)
    private String fromEmployeeName;

    @Column(name = "to_employee_id", nullable = false)
    private Long toEmployeeId;

    @Column(name = "to_employee_name", nullable = false, length = 100)
    private String toEmployeeName;

    @Column(name = "from_department", length = 50)
    private String fromDepartment;

    @Column(name = "to_department", length = 50)
    private String toDepartment;

    @Column(nullable = false, length = 50)
    private String eventType;

    @Column(nullable = false)
    private Double intensity;

    @Column(length = 500)
    private String description;

    @CreationTimestamp
    @Column(name = "event_time")
    private LocalDateTime eventTime;
}
