import React, { ChangeEvent, useEffect, useMemo, useState } from "react";
import {
  Container,
  Box,
  Stack,
  TextField,
  IconButton,
  Chip,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Avatar,
  Rating,
  Pagination,
  PaginationItem,
  CircularProgress,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import TuneIcon from '@mui/icons-material/Tune'; // Filter icon
import PeopleIcon from '@mui/icons-material/People';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { Course, CourseInquiry } from "../../../lib/types/course";
import CourseService from "../../services/CourseService";
import { CourseCollection } from "../../../lib/enums/course.enum";
import { serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { retrieveCourses } from "../coursesPage/selector";
import { setCourses } from "../coursesPage/slice";

const actionDispatch = (dispatch: Dispatch) => ({
  setCourses: (data: Course[]) => dispatch (setCourses(data)),
});

const coursesRetriever = createSelector(retrieveCourses, (courses) => ({ courses }));

interface CoursesProps {
  onAdd: (item: CartItem) => void;
}



export default function Courses(props: CoursesProps) {
  const { onAdd } = props;
  const dispatch = useDispatch();
  const { setCourses } = useMemo(() => actionDispatch(dispatch), [dispatch]);
  const { courses } = useSelector(coursesRetriever);
  const [isLoading, setIsLoading] = useState(true);
  const [savedCourses, setSavedCourses] = useState<string[]>([]); 

  const [courseSearch, setCourseSearch] = useState<CourseInquiry>({
    page: 1,
    limit: 6, 
    order: "createdAt",
    CourseCollection: CourseCollection.IT,
  });

  const [searchText, setSearchText] = useState<string>("");
  const history = useHistory();

  useEffect(() => {
    setIsLoading(true);
    const courseService = new CourseService();
    courseService
      .getCourses(courseSearch)
      .then((data) => {
        setCourses(data);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, [courseSearch, setCourses]);

  useEffect(() => {
    if(searchText === "") {
      setCourseSearch((prev) => (
        prev.search ? { ...prev, page: 1, search: "" } : prev
      ));
    }
  }, [searchText]);


  /* HANDLERS */
  const searchCollectionHandler = (collection: CourseCollection) => {
    setCourseSearch({
      ...courseSearch,
      page: 1,
      CourseCollection: collection,
    });
  };

  const searchOrderHandler = (order: string) => {
     setCourseSearch({
      ...courseSearch,
      page: 1,
      order: order,
    });
  }

  const searchHandler = () => {
    setCourseSearch({
      ...courseSearch,
      page: 1,
      search: searchText,
    });
  };

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    setCourseSearch({
      ...courseSearch,
      page: value,
    });
  };

  const chooseCourseHandler = (id: string) => {
    history.push(`/courses/${id}`);
  };

  // Basket ga qo'shish / olib tashlash
  const handleSaveToggle = (e: React.MouseEvent, course: Course) => {
    e.stopPropagation(); // Card click'ini to'xtatish
    
    const isSaved = savedCourses.includes(course._id);
    
    if (isSaved) {
      // Basketdan olib tashlash
      setSavedCourses(savedCourses.filter(id => id !== course._id));
    } else {
      // Basketga qo'shish
      setSavedCourses([...savedCourses, course._id]);
      
      // CartItem yaratish va onAdd ga yuborish
      const cartItem: CartItem = {
        _id: course._id,
        quantity: 1,
        name: course.courseName,
        price: course.coursePrice,
        image: course.courseImages[0],
      };
      
      onAdd(cartItem);
    }
  };

  // Kategoriyalarni enum'dan olish
  const courseCategories = Object.values(CourseCollection);

  return (
    <div className="course-page">
      <Container>
        <Stack spacing={4} my={5}>
          {/* SEARCH & FILTER SECTION */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            bgcolor="#f7f7f7"
            p={2}
            borderRadius={2}
          >
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Search courses..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") searchHandler();
              }}
              InputProps={{
                startAdornment: (
                  <IconButton onClick={searchHandler}>
                    <SearchIcon />
                  </IconButton>
                ),
              }}
            />
            <IconButton>
                <TuneIcon />
            </IconButton>
          </Stack>

          {/* CATEGORY & SORTING CHIPS */}
          <Stack spacing={2}>
             <Stack direction="row" spacing={1} alignItems="center" flexWrap={"wrap"} gap={1}>
                <Typography variant="subtitle1">Sort by:</Typography>
                <Chip 
                  label="Newest" onClick={() => searchOrderHandler("createdAt")} 
                  color={courseSearch.order === 'createdAt' ? 'primary' : 'default'} 
                />
                <Chip 
                  label="Price" onClick={() => searchOrderHandler("coursePrice")} 
                  color={courseSearch.order === 'coursePrice' ? 'primary' : 'default'} 
                />
                <Chip 
                  label="Popular" onClick={() => searchOrderHandler("courseViews")} 
                  color={courseSearch.order === 'courseViews' ? 'primary' : 'default'} 
                />
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center" flexWrap={"wrap"} gap={1}>
              <Typography variant="subtitle1">Category:</Typography>
              {courseCategories.map((cat) => (
                <Chip
                  key={cat}
                  label={cat}
                  onClick={() => searchCollectionHandler(cat)}
                  color={courseSearch.CourseCollection === cat ? "primary" : "default"}
                  onDelete={courseSearch.CourseCollection === cat ? () => setCourseSearch({...courseSearch, CourseCollection: undefined}) : undefined}
                />
              ))}
            </Stack>
          </Stack>

          {/* COURSES LIST */}
          {isLoading ? (
             <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px' }}>
                <CircularProgress />
             </Box>
          ) : (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
                gap: 3,
              }}
            >
              {courses.length > 0 ? (
                courses.map((course: Course) => {
                  const imagePath = `${serverApi}/${course.courseImages[0]}`;
                  const isSaved = savedCourses.includes(course._id);
                  
                  const authorImage = "/path/to/default/author.jpg"; // Buni backend'dan olish kerak

                  return (
                    <Card
                      key={course._id}
                      sx={{ cursor: "pointer", boxShadow: 3, borderRadius: 2 }}
                      onClick={() => chooseCourseHandler(course._id)}
                    >
                      <CardMedia
                        component="img"
                        height="180"
                        image={imagePath}
                        alt={course.courseName}
                      />
                      <CardContent sx={{ position: "relative", pt: 4 }}>
                        <Avatar
                          src={authorImage} 
                          sx={{
                            width: 56,
                            height: 56,
                            border: "2px solid white",
                            position: "absolute",
                            top: 0,
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                          }}
                        />
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="h6" component="div" color="primary.main" fontWeight="bold">
                                ${course.coursePrice}
                            </Typography>
                            <Rating 
                              name={`rating-${course._id}`}
                              value={course.courseRating} 
                              size="small"
                              sx={{
                                '& .MuiRating-iconFilled': {
                                  color: '#FFD700',
                                },
                                '& .MuiRating-iconHover': {
                                  color: '#FFD700',
                                },
                                '& .MuiRating-iconEmpty': {
                                  color: '#ccc',
                                },
                              }}
                            />
                        </Stack>

                        <Typography gutterBottom variant="h5" component="div" mt={1} fontWeight="bold">
                          {course.courseName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {course.courseDesc || "No description available."}
                        </Typography>
                      </CardContent>
                      <Box sx={{ p: 2, pt: 0, backgroundColor: '#fafafa' }}>
                         <Stack direction="row" justifyContent="space-between" alignItems="center" color="text.secondary">
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <PeopleIcon fontSize="small" />
                                <Typography variant="body2">{course.courseLeftCount} Seats</Typography>
                            </Box>
                             <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <AccessTimeIcon fontSize="small" />
                                <Typography variant="body2">{course.courseVolume} Hours</Typography>
                            </Box>
                             <Box 
                               sx={{ 
                                 display: 'flex', 
                                 alignItems: 'center', 
                                 gap: 0.5, 
                                 cursor: 'pointer', 
                                 color: isSaved ? 'primary.main' : 'text.secondary',
                                 transition: 'all 0.3s ease',
                                 '&:hover': { 
                                   color: 'primary.main',
                                   transform: 'scale(1.1)'
                                 } 
                               }}
                               onClick={(e) => handleSaveToggle(e, course)}
                             >
                                {isSaved ? <BookmarkIcon fontSize="small" /> : <BookmarkBorderIcon fontSize="small" />}
                                <Typography variant="body2">{isSaved ? 'Saved' : 'Save'}</Typography>
                            </Box>
                         </Stack>
                      </Box>
                    </Card>
                  );
                })
              ) : (
                <Typography variant="h6" color="text.secondary" sx={{ gridColumn: '1 / -1', textAlign: 'center', mt: 5 }}>
                    No courses found.
                </Typography>
              )}
            </Box>
          )}

          {/* PAGINATION */}
          <Stack className="pagination-section" alignItems="center" mt={4}>
            <Pagination
              count={
                courses.length > 0
                  ? courseSearch.page + 1 // Backend'dan umumiy sahifalar soni kelsa, shuni ishlatish kerak
                  : courseSearch.page
              }
              page={courseSearch.page}
              renderItem={(item) => (
                <PaginationItem
                  components={{
                    previous: ArrowBackIcon,
                    next: ArrowForwardIcon,
                  }}
                  {...item}
                  color="primary"
                />
              )}
              onChange={paginationHandler}
            />
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
