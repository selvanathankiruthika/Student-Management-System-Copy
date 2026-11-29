
import java.util.ArrayList;
import java.util.Scanner;

public class StudentManagement {

    ArrayList<Student> students = new ArrayList<>();

    // Add Student
    public void addStudent(Scanner sc) {

        System.out.print("Enter Student ID: ");
        int id = Integer.parseInt(sc.nextLine());

        if (findStudent(id) != null) {
            System.out.println("Student ID already exists!");
            return;
        }

        System.out.print("Enter Name: ");
        String name = sc.nextLine();

        System.out.print("Enter Age: ");
        int age = Integer.parseInt(sc.nextLine());

        System.out.print("Enter Department: ");
        String department = sc.nextLine();

        System.out.print("Enter Email: ");
        String email = sc.nextLine();

        Student s = new Student(id, name, age, department, email);
        students.add(s);

        System.out.println("Student added successfully!");
    }

    // View Students
    public void viewStudents() {

        if (students.isEmpty()) {
            System.out.println("No student records found!");
            return;
        }

        for (Student s : students) {
            s.display();
        }
    }

    // Search Student
    public void searchStudent(Scanner sc) {

        System.out.print("Enter Student ID: ");
        int id = Integer.parseInt(sc.nextLine());

        Student s = findStudent(id);

        if (s != null) {
            s.display();
        } else {
            System.out.println("Student not found!");
        }
    }

    // Update Student
    public void updateStudent(Scanner sc) {

        System.out.print("Enter Student ID to update: ");
        int id = Integer.parseInt(sc.nextLine());

        Student s = findStudent(id);

        if (s == null) {
            System.out.println("Student not found!");
            return;
        }

        System.out.print("Enter New Name: ");
        s.name = sc.nextLine();

        System.out.print("Enter New Age: ");
        s.age = Integer.parseInt(sc.nextLine());

        System.out.print("Enter New Department: ");
        s.department = sc.nextLine();

        System.out.print("Enter New Email: ");
        s.email = sc.nextLine();

        System.out.println("Student updated successfully!");
    }

    // Delete Student
    public void deleteStudent(Scanner sc) {

        System.out.print("Enter Student ID to delete: ");
        int id = Integer.parseInt(sc.nextLine());

        Student s = findStudent(id);

        if (s != null) {
            students.remove(s);
            System.out.println("Student deleted successfully!");
        } else {
            System.out.println("Student not found!");
        }
    }

    // Find Student
    private Student findStudent(int id) {

        for (Student s : students) {
            if (s.id == id) {
                return s;
            }
        }

        return null;
    }
}
