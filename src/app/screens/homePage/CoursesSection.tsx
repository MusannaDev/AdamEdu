/**
 * CoursesSection Component - Redux Integration
 * Course cards with image overlay, title, views, and description
 * Uses Redux selector with createSelector pattern
 */

import { Box, Container, Stack } from '@mui/material';
import React from 'react';
import { CssVarsProvider } from '@mui/joy/styles';
import Card from '@mui/joy/Card';
import CardCover from '@mui/joy/CardCover';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import { CardOverflow } from '@mui/joy';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useSelector } from 'react-redux';
import { createSelector } from 'reselect';
import { retrievePopularCourses } from './selector';
import { Course } from '../../../lib/types/course';
import { serverApi } from '../../../lib/config';
import '../../../css/home.css';

/* REDUX SLICE & SELECTOR */

const popularCoursesRetriever = createSelector(
  retrievePopularCourses,
  (popularCourses) => ({ popularCourses })
);

export default function CoursesSection() {
  const { popularCourses } = useSelector(popularCoursesRetriever);

  /* console.log("popularCourses:", popularCourses); */
  return (
    <div className="popular-courses-frame">
      <Container>
        <Stack className="popular-section">
          <Box className="category-title">Popular Courses</Box>
          <Stack className="cards-frame">
            {popularCourses.length !== 0 ? (
              popularCourses.map((course: Course) => {
                const imagePath = `${serverApi}/${course.courseImages[0]}`;
                return (
                  <CssVarsProvider key={course._id}>
                    <Card className={'card'}>
                      <CardCover>
                        <img src={imagePath} alt="" />
                      </CardCover>
                      <CardCover className={'card-cover'} />
                      <CardContent sx={{ justifyContent: 'flex-end' }}>
                        <Stack
                          flexDirection={'row'}
                          justifyContent={'space-between'}
                        >
                          <Typography
                            level="h2"
                            fontSize="lg"
                            textColor="#fff"
                            mb={1}
                          >
                            {course.courseName}
                          </Typography>
                          <Typography
                            sx={{
                              fontWeight: 'md',
                              color: 'neutral.300',
                              alignItems: 'center',
                              display: 'flex',
                            }}
                          >
                            {course.courseViews}
                            <VisibilityIcon
                              sx={{ fontSize: 25, marginLeft: '5px' }}
                            />
                          </Typography>
                        </Stack>
                        <CardOverflow
                          sx={{
                            display: 'flex',
                            gap: 1.5,
                            py: 1.5,
                            px: 'var(--Card-padding)',
                            borderTop: '1px solid',
                            height: '60px',
                          }}
                        >
                          <Typography
                            startDecorator={<DescriptionOutlinedIcon />}
                            textColor="neutral.300"
                          >
                            {course.courseDesc}
                          </Typography>
                        </CardOverflow>
                      </CardContent>
                    </Card>
                  </CssVarsProvider>
                );
              })
            ) : (
              <Box className="no-data"> Popular courses are not available!</Box>
            )}
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
