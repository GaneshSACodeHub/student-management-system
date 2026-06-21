package com.sms.student_management.entity;

import com.sms.student_management.entity.enums.Grade;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * Entity representing a Student.
 *
 * Hibernate will auto-create/update the "students" table based on this class
 * (spring.jpa.hibernate.ddl-auto=update).
 *
 * averageMarks and grade are NEVER set by client input - they are calculated
 * and assigned exclusively by the Service layer (StudentService) on Create/Update.
 */
@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false, unique = true)
    private String rollNumber;

    @Column(nullable = false, unique = true)
    private String email;

    private String phoneNumber;

    private LocalDate dateOfBirth;

    private String department;

    @Column(nullable = false)
    private Integer marks1;

    @Column(nullable = false)
    private Integer marks2;

    @Column(nullable = false)
    private Integer marks3;

    @Column(nullable = false)
    private Integer marks4;

    @Column(nullable = false)
    private Integer marks5;

    // Derived field - calculated by StudentService, never set by client
    @Column(nullable = false)
    private Double averageMarks;

    // Derived field - calculated by StudentService, never set by client
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Grade grade;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

}