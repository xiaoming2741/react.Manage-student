import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define Student type
export interface Student {
  id: number;
  name: string;
  email: string;
  phone: string;
  enrollNumber: string;
  dateOfAdmission: string;
}

// Define state type
interface StudentState {
  students: Student[];
}

// Initial state
const initialState: StudentState = {
  students: [],
};

// Create slice
const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    addStudent: (state, action: PayloadAction<Student>) => {
      state.students.push(action.payload);
    },
    deleteStudent: (state, action: PayloadAction<number>) => {
      state.students = state.students.filter(
        (student) => student.id !== action.payload
      );
    },
  },
});

// Export actions and reducer
export const { addStudent, deleteStudent } = studentSlice.actions;
export default studentSlice.reducer;
