import React, { useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { RootState, AppDispatch } from '../../redux/store.js'; // Adjust import path to your store
// import { addStudent, deleteStudent } from "../../redux/studentSlice.js";
import {
  Button,
//   Avatar,
} from "@mui/material";
// import AddStudentDialog from "../AddStudentDialog";
// import DeleteStudentDialog from "../DeleteStudentDialog";

// Define Student type
// interface Student {
//   id: number;
//   name: string;
//   email: string;
//   phone: string;
//   enrollNumber: string;
//   dateOfAdmission: string;
// }

function List() {
  const [open, setOpen] = useState<boolean>(false);
//   const [deleteOpen, setDeleteOpen] = useState<boolean>(false);

//   const dispatch = useDispatch<AppDispatch>();

  // Access students list from Redux store with proper typing
//   const students = useSelector((state: RootState) => state.students.students);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

//   const handleDeleteOpen = () => setDeleteOpen(true);
//   const handleDeleteClose = () => setDeleteOpen(false);

//   const addNewStudent = (studentData: Omit<Student, "id">) => {
//     const newStudent: Student = {
//       ...studentData,
//       id: Date.now(),
//     };
//     dispatch(addStudent(newStudent));
//     setOpen(false);
//   };

//   const handleDeleteStudent = (id: number) => {
//     console.log(id, "id");
//     dispatch(deleteStudent(id));
//   };

  return (
    <div className="list-content">
      <div className="list-header">
        <div className="dashboard-logo-text">Students List</div>
        <Button
          variant="contained"
          sx={{ width: "180px", background: "#feaf00", boxShadow: "none" }}
          onClick={handleOpen}
        >
          ADD NEW STUDENT
        </Button>
      </div>
      {open && <div className="overlay" onClick={handleClose}></div>}
      <div className="list-line"></div>
      <div className="list-table">
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Enroll Number</th>
              <th>Date of Admission</th>
              <th></th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {/* {students.map((student: Student, index: number) => (
              <tr key={student.id ?? index} style={{ marginTop: "10px" }}>
                <td>
                  <Avatar
                    src="image/profile.jpg"
                    alt="Profile"
                    sx={{
                      width: 60,
                      height: 60,
                      objectFit: "cover",
                      marginLeft: "12px",
                      borderRadius: "8px",
                    }}
                  />
                </td>
                <td>{student.name}</td>
                <td>{student.email}</td>
                <td>{student.phone}</td>
                <td>{student.enrollNumber}</td>
                <td>{student.dateOfAdmission}</td>
                <td className="crud">
                  <img src="image/edit.svg" alt="edit" />
                </td>
                <td className="crud">
                  <Button onClick={handleDeleteOpen}>
                    <img src="image/delete.svg" alt="delete" />
                  </Button>
                </td>
                {deleteOpen && (
                  <div className="overlay" onClick={handleDeleteClose}></div>
                )}
              </tr>
            ))} */}
          </tbody>
        </table>
      </div>

      {/* <AddStudentDialog
        open={open}
        handleClose={handleClose}
        addStudent={addNewStudent}
      />
      <DeleteStudentDialog
        open={deleteOpen}
        handleClose={handleDeleteClose}
        deleteStudent={handleDeleteStudent}
      /> */}
    </div>
  );
}

export default List;
