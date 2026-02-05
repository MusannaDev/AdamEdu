
import { CourseCollection, CourseType, CourseStatus } from "../enums/course.enum";

export interface Course {
  _id: string;
  courseStatus: CourseStatus;
  CourseCollection: CourseCollection;
  courseName: string;
  coursePrice: number;
  courseLeftCount: number;
  courseSize: CourseType;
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


export interface CourseInput {
  courseStatus?: CourseStatus;
  CourseCollection: CourseCollection;
  courseName: string;
  coursePrice: number;
  courseLeftCount: number;
  courseType?: CourseType;
  courseVolume?: number;
  courseDesc?: string;
  courseImages?: string[];
  courseViews?: number;
}

export interface CourseUpdateInput {
  _id: string;
  courseStatus?: CourseStatus;
  CourseCollection?: CourseCollection;
  courseName?: string;
  coursePrice?: number;
  courseLeftCount?: number;
  courseSize?: CourseType;
  courseVolume?: number;
  courseDesc?: string;
  courseImages?: string[];
  courseViews?: number;
}

