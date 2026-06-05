import React from 'react';
import { Box, Typography, Container, Grid, IconButton } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SkypeIcon from '@mui/icons-material/PhoneAndroid';
import "../../../css/home.css";

interface Instructor {
  id: string;
  name: string;
  image: string;
  specialty: string;
  facebook?: string;
  twitter?: string;
  linkedin?: string;
  skype?: string;
}

const instructors: Instructor[] = [
  {
    id: '1',
    name: 'ISABELLA',
    image: '../../img/instructor2.jpeg',
    specialty: 'Web Development',
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    skype: '#',
  },
  {
    id: '2',
    name: 'HAKAN AHMED',
    image: '../../img/instructor1.png',
    specialty: 'Article Writing',
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    skype: '#',
  },
  {
    id: '3',
    name: 'BENJAMIN',
    image: '../../img/instructor3.jpeg',
    specialty: 'Graphics Design',
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    skype: '#',
  },
  {
    id: '4',
    name: 'MICHAEL',
    image: '../../img/instructor5.jpeg',
    specialty: 'Apps Development',
    facebook: '#',
    twitter: '#',
    linkedin: '#',
    skype: '#',
  },
];

export default function InstructorsSection() {
  return (
    <Box className="instructors-section">
      <Container>
        <Box className="section-header">
          <Typography variant="h3" className="section-title">
            Our Expert Instructor
          </Typography>
          <Typography variant="body1" className="section-description">
            Our instructors are experienced professionals with years of industry expertise. 
            They are dedicated to helping students grow their skills and achieve their goals 
            through practical, real-world training and personalized guidance.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {instructors.map((instructor) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={instructor.id}>
              <Box className="instructor-card">
                <Box className="instructor-image-wrapper">
                  <img 
                    src={instructor.image} 
                    alt={instructor.name}
                    className="instructor-image"
                  />
                  
                  <Box className="instructor-overlay">
                    <Box className="social-icons">
                      {instructor.facebook && (
                        <IconButton 
                          className="social-icon"
                          href={instructor.facebook}
                          target="_blank"
                        >
                          <FacebookIcon />
                        </IconButton>
                      )}
                      {instructor.twitter && (
                        <IconButton 
                          className="social-icon"
                          href={instructor.twitter}
                          target="_blank"
                        >
                          <TwitterIcon />
                        </IconButton>
                      )}
                      {instructor.linkedin && (
                        <IconButton 
                          className="social-icon"
                          href={instructor.linkedin}
                          target="_blank"
                        >
                          <LinkedInIcon />
                        </IconButton>
                      )}
                      {instructor.skype && (
                        <IconButton 
                          className="social-icon"
                          href={instructor.skype}
                          target="_blank"
                        >
                          <SkypeIcon />
                        </IconButton>
                      )}
                    </Box>
                  </Box>
                </Box>

                <Box className="instructor-info">
                  <Typography variant="h6" className="instructor-name">
                    {instructor.name}
                  </Typography>
                  <Typography variant="body2" className="instructor-specialty">
                    {instructor.specialty}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
