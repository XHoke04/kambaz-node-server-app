import { v4 as uuidv4 } from "uuid";
export default function EnrollmentsDao(db) {
  function findEnrollmentsForUser(userId) {
    return db.enrollments.filter((enrollment) => enrollment.user === userId);
  }

  function enrollUserInCourse(userId, courseId) {
    const alreadyEnrolled = db.enrollments.some(
      (enrollment) =>
        enrollment.user === userId && enrollment.course === courseId,
    );
    if (!alreadyEnrolled) {
      db.enrollments.push({ _id: uuidv4(), user: userId, course: courseId });
    }
    return findEnrollmentsForUser(userId);
  }

  function unenrollUserFromCourse(userId, courseId) {
    db.enrollments = db.enrollments.filter(
      (enrollment) =>
        !(
          enrollment.user === userId && enrollment.course === courseId
        ),
    );
    return findEnrollmentsForUser(userId);
  }

  return {
    findEnrollmentsForUser,
    enrollUserInCourse,
    unenrollUserFromCourse,
  };
}
