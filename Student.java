
public class Student {

    int id;
    String name;
    int age;
    String department;
    String email;

    public Student(int id, String name, int age,
                   String department, String email) {

        this.id = id;
        this.name = name;
        this.age = age;
        this.department = department;
        this.email = email;
    }

    public void display() {

        System.out.println("Student ID: " + id);
        System.out.println("Name: " + name);
        System.out.println("Age: " + age);
        System.out.println("Department: " + department);
        System.out.println("Email: " + email);

        System.out.println("----------------------------");
    }
}
