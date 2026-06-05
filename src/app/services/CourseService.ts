import axios from "axios";
import { serverApi } from "../../lib/config";
import { Course, CourseInquiry } from "../../lib/types/course";

class CourseService {
  private readonly path: string;

  constructor() {
    this.path = serverApi || 'http://localhost:3000';
  }

  public async getCourses(input: CourseInquiry): Promise<Course[]> {
    try{
      let url = `${this.path}/course/all/?order=${input.order}&page=${input.page}&limit=${input.limit}`;
      if (input.CourseCollection) 
        url += `&CourseCollection=${input.CourseCollection}`;
      if (input.search) url += `&search=${input.search}`;

      const result = await axios.get(url);
      return result.data;
      
    } catch(err){
      throw err;
    }
  }

  public async getCourse(courseId: string): Promise<Course> {
    try{
      const url = `${this.path}/course/${courseId}`;
      const result = await axios.get(url, { withCredentials: true });
      
      return result.data;
    } catch(err) {
      throw err;
    }
  }

}


export default CourseService;
