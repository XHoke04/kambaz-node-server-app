import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

export default function AssignmentsDao(db) {
  function findAssignmentsForCourse(courseId) {
    return model.find({ course: courseId });
  }

  function findAssignmentById(assignmentId) {
    return model.findById(assignmentId);
  }

  function createAssignment(assignment) {
    const { _id, ...assignmentData } = assignment;
    const newAssignment = { ...assignmentData, _id: uuidv4() };
    return model.create(newAssignment);
  }

  async function updateAssignment(assignmentId, assignmentUpdates) {
    const assignment = await model.findById(assignmentId);
    if (!assignment) return null;
    Object.assign(assignment, assignmentUpdates);
    await assignment.save();
    return assignment;
  }

  function deleteAssignment(assignmentId) {
    return model.deleteOne({ _id: assignmentId });
  }

  return {
    findAssignmentsForCourse,
    findAssignmentById,
    createAssignment,
    updateAssignment,
    deleteAssignment,
  };
}
