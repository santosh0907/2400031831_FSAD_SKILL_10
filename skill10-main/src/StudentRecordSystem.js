import React, { useState } from "react";

function StudentRecordSystem() {

  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (name === "" || course === "") {
      alert("Please enter all details");
      return;
    }

    const newStudent = {
      name: name,
      course: course
    };

    setStudents([...students, newStudent]);
    setName("");
    setCourse("");
  };

  return (
    <div style={{textAlign:"center"}}>
      <h2>Student Record System</h2>

      <input
        type="text"
        placeholder="Enter Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <br /><br />

      <button onClick={addStudent}>Add Student</button>

      <h3>Student List</h3>

      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student.name} - {student.course}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default StudentRecordSystem;