package com.example.crud.service;

import com.example.crud.model.Student;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    private final List<Student> students = new ArrayList<>();
    private int nextId = 1;

    public StudentService() {
        students.add(new Student(nextId++, "Arun", "arun@example.com", "Java"));
        students.add(new Student(nextId++, "Priya", "priya@example.com", "Spring Boot"));
    }

    public List<Student> getAllStudents() {
        return students;
    }

    public Optional<Student> getStudentById(int id) {
        return students.stream()
                .filter(student -> student.getId() == id)
                .findFirst();
    }

    public Student addStudent(Student student) {
        student.setId(nextId++);
        students.add(student);
        return student;
    }

    public boolean updateStudent(int id, Student updatedStudent) {
        Optional<Student> existingStudent = getStudentById(id);

        if (existingStudent.isEmpty()) {
            return false;
        }

        Student student = existingStudent.get();
        student.setName(updatedStudent.getName());
        student.setEmail(updatedStudent.getEmail());
        student.setCourse(updatedStudent.getCourse());
        return true;
    }

    public boolean deleteStudent(int id) {
        return students.removeIf(student -> student.getId() == id);
    }
}
