import { Button, Form, Input, Select } from "antd";
import { CGPADisplay } from "./components/cgpa-display";
import { CourseCard } from "./components/course-card";
// import { Button } from "./components/ui/button"; // Remove or replace with native button
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import RootLayout from "./layout";

const GRADE_MAP = {
  A: 4.0,
  "A-": 3.7,
  "B+": 3.3,
  B: 3.0,
  "B-": 2.7,
  "C+": 2.3,
  C: 2.0,
  "C-": 1.7,
  "D+": 1.3,
  D: 1.0,
  F: 0.0,
};

const CREDIT_HOURS_OPTIONS = [1, 1.5, 2, 3, 4, 6];

export default function App() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({
    name: "",
    grade: undefined,
    creditHours: undefined,
  });
  const [form] = Form.useForm();

  const getGradeInfo = (grade) => {
    const gpa = GRADE_MAP[grade] ?? 0;
    return { letter: grade, gpa };
  };

  const calculateCGPA = () => {
    if (courses.length === 0) return 0;
    const totalPoints = courses.reduce((sum, course) => {
      const gradeInfo = getGradeInfo(course.grade);
      return sum + gradeInfo.gpa * course.creditHours;
    }, 0);
    const totalCredits = courses.reduce(
      (sum, course) => sum + course.creditHours,
      0
    );
    return totalCredits === 0 ? 0 : totalPoints / totalCredits;
  };

  const handleAddCourse = async () => {
    try {
      const values = await form.validateFields();
      const creditHours = Number.parseFloat(values.creditHours);
      const courseName = values.name.trim() || `Course ${courses.length + 1}`;
      setCourses([
        ...courses,
        {
          id: Date.now().toString(),
          name: courseName,
          grade: values.grade,
          creditHours,
        },
      ]);
      setNewCourse({ name: "", grade: "", creditHours: "" });
      form.resetFields();
    } catch (err) {
      // Validation failed, AntD will show errors
    }
  };

  const handleDeleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };

  return (
    <RootLayout>
      <main className="min-h-screen bg-gradient-to-br from-background to-secondary/10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3 tracking-tight text-blue-600">
              CGPA Calculator
            </h1>
            <p className="text-lg text-muted-foreground">
              Track your academic performance with precision
            </p>
          </div>

          <div className="grid gap-8 mb-8">
            {/* Input Section */}
            <div className="bg-card rounded-2xl shadow-sm border border-border p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-foreground mb-6">
                Add Course
              </h2>
              <div className="space-y-4">
                <Form
                  form={form}
                  layout="vertical"
                  initialValues={{
                    name: "",
                    grade: undefined,
                    creditHours: undefined,
                  }}
                  onValuesChange={(_, allValues) => setNewCourse(allValues)}
                  key={JSON.stringify(newCourse)}
                >
                  <Form.Item
                    label="Course Name (Optional)"
                    name="name"
                    rules={[]}
                  >
                    <Input placeholder="e.g., Mathematics, Physics" />
                  </Form.Item>
                  <div className="grid grid-cols-2 gap-4">
                    <Form.Item
                      label="Grade"
                      name="grade"
                      rules={[
                        { required: true, message: "Please select a grade" },
                      ]}
                    >
                      <Select placeholder="Select Grade">
                        {Object.keys(GRADE_MAP).map((grade) => (
                          <Select.Option key={grade} value={grade}>
                            {grade}
                          </Select.Option>
                        ))}
                      </Select>
                    </Form.Item>
                    <Form.Item
                      label="Credit Hours"
                      name="creditHours"
                      rules={[
                        {
                          required: true,
                          message: "Please select credit hours",
                        },
                      ]}
                    >
                      <Select placeholder="Select Credit Hours">
                        {CREDIT_HOURS_OPTIONS.map((hours) => (
                          <Select.Option key={hours} value={hours}>
                            {hours}
                          </Select.Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </div>
                  <Form.Item>
                    <Button
                      type="primary"
                      onClick={handleAddCourse}
                      block
                      icon={<Plus className="w-5 h-5 mr-2 mt-1" />}
                    >
                      Add Course
                    </Button>
                  </Form.Item>
                </Form>
              </div>
            </div>

            {/* CGPA Display */}
            <CGPADisplay cgpa={calculateCGPA()} />
          </div>

          {/* Courses List */}
          {courses.length > 0 ? (
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-foreground">
                Your Courses
              </h2>
              {courses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  gradeInfo={getGradeInfo(course.grade)}
                  onDelete={() => handleDeleteCourse(course.id)}
                />
              ))}
              <button
                onClick={() => setCourses([])}
                className="w-full mt-6 border border-border rounded-lg py-2 flex items-center justify-center text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Courses
              </button>
            </div>
          ) : (
            <div className="bg-card rounded-2xl border border-border border-dashed p-12 text-center">
              <div className="text-6xl mb-4">📚</div>
              <p className="text-lg text-muted-foreground">
                No courses added yet. Start by adding your first course!
              </p>
            </div>
          )}
        </div>
        <footer className="mt-12 text-center text-xs text-muted-foreground opacity-80">
          © 2026 Naim Howlader. All rights reserved.
        </footer>
      </main>
    </RootLayout>
  );
}
