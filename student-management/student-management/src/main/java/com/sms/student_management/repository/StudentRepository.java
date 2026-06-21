package com.sms.student_management.repository;

import com.sms.student_management.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

/**
 * Spring Data JPA repository for Student.
 *
 * Extending JpaRepository<Student, Long> automatically provides: save(),
 * findById(), findAll(), deleteById(), existsById(), count(), and more -
 * no implementation code needed, Spring generates it at runtime.
 */
public interface StudentRepository extends JpaRepository<Student, Long> {

    /**
     * Used by StudentService to proactively check for a duplicate roll number
     * before saving - throws DuplicateResourceException if true.
     */
    boolean existsByRollNumber(String rollNumber);

    /**
     * Used by StudentService to proactively check for a duplicate email
     * before saving - throws DuplicateResourceException if true.
     */
    boolean existsByEmail(String email);

    /**
     * Used during Update to check if a roll number belongs to a DIFFERENT
     * student (excluding the student currently being updated), so a student
     * can keep their own existing roll number without triggering a false
     * duplicate conflict.
     */
    boolean existsByRollNumberAndIdNot(String rollNumber, Long id);

    /**
     * Used during Update to check if an email belongs to a DIFFERENT student
     * (excluding the student currently being updated).
     */
    boolean existsByEmailAndIdNot(String email, Long id);

    /**
     * Convenience lookup used internally (e.g., for friendly duplicate
     * error messages or future use cases).
     */
    Optional<Student> findByRollNumber(String rollNumber);

    /**
     * Searches students by full name OR roll number, case-insensitive,
     * partial match. Backs GET /api/students/search?keyword=
     */
    @Query("SELECT s FROM Student s WHERE " +
            "LOWER(s.fullName) LIKE LOWER(CONCAT('%', :keyword, '%')) " +
            "OR LOWER(s.rollNumber) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> searchByNameOrRollNumber(@Param("keyword") String keyword);

}