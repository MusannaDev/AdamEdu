import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Stack,
  Box,
  Avatar,
  Rating,
  Button,
  Typography,
} from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import GroupIcon from "@mui/icons-material/Group";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { Course } from "../../../lib/types/course";
import { Member } from "../../../lib/types/member";

interface CourseCardProps {
  member: Member;
  course: Course;
  onSave: (courseId: string) => void;
}

export default function CourseCard({ member, course, onSave }: CourseCardProps) {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        transition: "all 0.3s ease",
        "&:hover": {
          boxShadow: "0 8px 16px rgba(0, 0, 0, 0.15)",
          transform: "translateY(-4px)",
        },
      }}
    >
      {/* Course Image */}
      <Box sx={{ position: "relative" }}>
        <CardMedia
          component="img"
          height="200"
          alt={course.courseDesc}
          sx={{ objectFit: "cover" }}
        >
          {course.courseImages}
        </CardMedia>

        {/* Price Badge */}
        <Box
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            backgroundColor: "white",
            padding: "6px 12px",
            borderRadius: "6px",
            fontWeight: "bold",
            fontSize: "18px",
            color: "#1976d2",
          }}
        >
          ${course.coursePrice}
        </Box>

        {/* Instructor Avatar (Overlapping) */}
        <Avatar
          sx={{
            position: "absolute",
            bottom: -20,
            left: 12,
            width: 56,
            height: 56,
            border: "3px solid white",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.15)",
          }}
        > {member.memberImage}
          {member.memberNick}
          </Avatar>
      </Box>

      {/* Content */}
      <CardContent
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          paddingTop: "32px",
        }}
      >
        {/* Rating */}
        <Stack direction="row" spacing={1} sx={{ marginBottom: "8px" }}>
          <Rating
            value={course.courseRating}
            readOnly
            size="small"
            sx={{ color: "#ffc107" }}
          />
        </Stack>

        {/* Title */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            marginBottom: "8px",
            color: "#1a237e",
            fontSize: "16px",
          }}
        >
          {course.courseName}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            color: "#666",
            marginBottom: "16px",
            flex: 1,
            lineHeight: 1.5,
          }}
        >
          {course.courseDesc}
        </Typography>

        {/* Course Info */}
        <Stack
          direction="row"
          spacing={2}
          sx={{
            marginBottom: "12px",
            paddingBottom: "12px",
            borderBottom: "1px solid #eee",
          }}
        >
          <Stack direction="row" spacing={0.5} alignItems="center">
            <GroupIcon sx={{ fontSize: "18px", color: "#ffc107" }} />
            <Typography variant="caption" sx={{ color: "#666" }}>
              {course.courseLeftCount} Seats
            </Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} alignItems="center">
            <AccessTimeIcon sx={{ fontSize: "18px", color: "#ffc107" }} />
            <Typography variant="caption" sx={{ color: "#666" }}>
              {course.courseVolume} Hours
            </Typography>
          </Stack>
          <Button
            size="small"
            startIcon={course.courseViews ? <FavoriteIcon /> : <FavoriteBorderIcon />}
            onClick={() => onSave(course._id)}
            sx={{
              marginLeft: "auto",
              color: course.courseStatus ? "#e91e63" : "#999",
              textTransform: "none",
              padding: 0,
              minWidth: "auto",
              "&:hover": {
                backgroundColor: "transparent",
                color: "#e91e63",
              },
            }}
          >
            Save
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
