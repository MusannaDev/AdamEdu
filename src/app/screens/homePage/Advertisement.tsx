import React, { useState } from "react";
import { Box, Container, Typography, Button, Collapse, Modal, IconButton } from "@mui/material";
import PlayCircleOutlineIcon from "@mui/icons-material/PlayCircleOutline";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import "../../../css/home.css";

export default function Advertisement() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const handleEnrollClick = () => {
    setIsExpanded(!isExpanded);
  };

  const handleVideoOpen = () => {
    setIsVideoModalOpen(true);
  };

  const handleVideoClose = () => {
    setIsVideoModalOpen(false);
  };

  return (
    <div className="advertisement-frame-new">
      <Container maxWidth="xl">
        <Box className="advertisement-content-wrapper">
          {/* LEFT SECTION - TEXT CONTENT */}
          <Box className="advertisement-text-section">
            <Typography variant="h3" className="advertisement-title">
              Welcome To Our Learapress
            </Typography>
            <Box className="title-underline-ad"></Box>

            {/* SHORT DESCRIPTION */}
            <Box className="advertisement-description">
              <Typography variant="body1" className="description-text">
                Discover a world of knowledge with our comprehensive online learning platform. 
                We offer expert-led courses designed to help you master new skills, advance your 
                career, and achieve your educational goals.
              </Typography>
              
              <Typography variant="body1" className="description-text">
                Our platform provides interactive lessons, practical projects, and personalized 
                learning paths tailored to your pace and interests.
              </Typography>
            </Box>

            {/* EXPANDABLE FULL CONTENT */}
            <Collapse in={isExpanded} timeout="auto" unmountOnExit>
              <Box className="advertisement-full-content">
                <Typography variant="h5" className="full-content-subtitle">
                  Why Choose Learapress?
                </Typography>
                
                <Typography variant="body1" className="full-content-text">
                  <strong>Expert Instructors:</strong> Learn from industry professionals with years of 
                  real-world experience. Our instructors are passionate about teaching and committed 
                  to your success.
                </Typography>

                <Typography variant="body1" className="full-content-text">
                  <strong>Flexible Learning:</strong> Study at your own pace, anytime and anywhere. 
                  Access course materials on desktop, tablet, or mobile devices. Download resources 
                  for offline learning.
                </Typography>

                <Typography variant="body1" className="full-content-text">
                  <strong>Hands-On Projects:</strong> Apply what you learn through real-world projects 
                  and assignments. Build a portfolio that showcases your skills to potential employers.
                </Typography>

                <Typography variant="body1" className="full-content-text">
                  <strong>Certificates:</strong> Earn recognized certificates upon course completion 
                  that you can share on LinkedIn and add to your resume. Stand out in the job market 
                  with verified credentials.
                </Typography>

                <Typography variant="body1" className="full-content-text">
                  <strong>Community Support:</strong> Join a vibrant community of learners. Connect 
                  with peers, participate in discussions, and get help from instructors and teaching 
                  assistants whenever you need it.
                </Typography>

                <Typography variant="body1" className="full-content-text">
                  <strong>Career Services:</strong> Get access to career guidance, resume reviews, 
                  interview preparation, and job placement assistance. We're invested in your 
                  professional growth.
                </Typography>

                <Typography variant="h5" className="full-content-subtitle">
                  Start Your Learning Journey Today
                </Typography>

                <Typography variant="body1" className="full-content-text">
                  Whether you're looking to switch careers, advance in your current role, or simply 
                  learn something new, Learapress has the courses and resources you need. Our platform 
                  offers over 500+ courses across technology, business, design, marketing, and more.
                </Typography>

                <Typography variant="body1" className="full-content-text">
                  Join thousands of successful students who have transformed their careers through 
                  our courses. Start with a free trial and experience the difference quality education 
                  can make in your life.
                </Typography>
              </Box>
            </Collapse>

            {/* ENROLL BUTTON */}
            <Button
              variant="contained"
              size="large"
              className="enroll-button-new"
              onClick={handleEnrollClick}
              sx={{
                backgroundColor: 'var(--primary-color)',
                border: '2px solid var(--primary-color)',
                borderRadius: '12px',
                padding: '14px 40px',
                fontSize: '16px',
                fontWeight: 700,
                textTransform: 'none',
                marginTop: '24px',
                boxShadow: '0 6px 20px rgba(253, 183, 20, 0.4)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: 'var(--primary-dark)',
                  borderColor: 'var(--primary-dark)',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 8px 28px rgba(253, 183, 20, 0.5)',
                }
              }}
              endIcon={isExpanded ? null : <ArrowForwardIcon />}
            >
              {isExpanded ? 'Show Less' : 'Read More'}
            </Button>
          </Box>

          {/* RIGHT SECTION - VIDEO/IMAGE */}
          <Box className="advertisement-media-section">
            <Box className="media-wrapper" onClick={handleVideoOpen}>
              <video 
                className="advertisement-video"
                autoPlay={true}
                loop
                muted
                playsInline
                data-video-media=""
              >
                <source type="video/mp4" src="video/AdamEdu_video.mp4"/>
              </video>
              
              {/* PLAY ICON OVERLAY */}
              <Box className="play-icon-overlay">
                <PlayCircleOutlineIcon 
                  sx={{ 
                    fontSize: 80, 
                    color: 'var(--primary-color)',
                    filter: 'drop-shadow(0 4px 12px rgba(253, 183, 20, 0.6))',
                  }} 
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* VIDEO MODAL - FULLSCREEN */}
      <Modal
        open={isVideoModalOpen}
        onClose={handleVideoClose}
        className="video-modal-new"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box className="video-modal-content">
          {/* CLOSE BUTTON */}
          <IconButton
            className="video-close-button"
            onClick={handleVideoClose}
            sx={{
              position: 'absolute',
              top: 20,
              right: 20,
              zIndex: 10,
              backgroundColor: 'var(--primary-color)',
              color: 'white',
              width: 50,
              height: 50,
              '&:hover': {
                backgroundColor: 'var(--primary-dark)',
                transform: 'scale(1.1)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            <CloseIcon fontSize="large" />
          </IconButton>

          {/* FULLSCREEN VIDEO */}
          <video 
            className="advertisement-video-fullscreen"
            autoPlay={true}
            controls
            playsInline
          >
            <source type="video/mp4" src="video/AdamEdu_video.mp4"/>
          </video>
        </Box>
      </Modal>
    </div>
  );
}