package com.sms.student_management.entity;

import com.sms.student_management.entity.enums.AttendanceStatus;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Entity representing a single Attendance record for a student on a given date.
 *
 * Hibernate will auto-create/update the "attendance" table based on this class
 * (spring.jpa.hibernate.ddl-auto=update).
 *
 * Uses a proper @ManyToOne relationship to Student: many Attendance records
 * belong to one Student. Hibernate will generate a "student_id" foreign key
 * column in the "attendance" table referencing "students.id".
 */
@Entity
@Table(name = "attendance")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Attendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    @Column(nullable = false)
    private LocalDate date;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AttendanceStatus status;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

}