/**
 * FeaturesSection Component - Using CSS Classes
 * Feature cards with icons and descriptions
 */

import { Box, Container } from '@mui/material';
import {
  School as SchoolIcon,
  EmojiEvents as TrophyIcon,
  Support as SupportIcon,
  TrendingUp as TrendingUpIcon,
} from '@mui/icons-material';


const features = [
  {
    icon: <SchoolIcon sx={{ fontSize: 48 }} />,
    title: 'Expert Instructors',
    description: 'Learn from industry professionals with years of experience',
  },
  {
    icon: <TrophyIcon sx={{ fontSize: 48 }} />,
    title: 'Certified Courses',
    description: 'Get recognized certifications upon course completion',
  },
  {
    icon: <SupportIcon sx={{ fontSize: 48 }} />,
    title: '24/7 Support',
    description: 'Round-the-clock assistance for all your learning needs',
  },
  {
    icon: <TrendingUpIcon sx={{ fontSize: 48 }} />,
    title: 'Career Growth',
    description: 'Boost your career with practical skills and knowledge',
  },
];

export default function FeaturesSection() {
  return (
    <Box className="features-section">
      <Container maxWidth="lg" className="features-container">
        <Box className="features-header">
          <h2 className="features-title">Why Choose LearaPress</h2>
          <p className="features-subtitle">
            We provide comprehensive learning solutions tailored to your needs
          </p>
        </Box>

        <Box className="features-grid">
          {features.map((feature, index) => (
            <Box key={index} className="feature-card">
              <Box className="feature-icon">{feature.icon}</Box>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
