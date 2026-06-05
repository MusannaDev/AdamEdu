
import { CourseCollection, CourseType, CourseStatus, CourseDuration } from "../enums/course.enum";

export interface Course {
  _id: string;
  courseStatus: CourseStatus;
  CourseCollection: CourseCollection;
  courseName: string;
  coursePrice: number;
  courseLeftCount: number;
  courseType: CourseType;
  courseDuration: CourseDuration
  courseVolume: number;
  courseDesc?: string;
  courseImages: string[];
  courseViews: number;
  courseRating: number;
  courseTitle: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CourseInquiry {
  order: string;
  page: number;
  limit: number;
  CourseCollection?: CourseCollection;
  search?: string;
}




