/**
 * CTASection Component - Using CSS Classes
 * Call To Action Section with enrollment CTA
 */

import { Box, Container } from '@mui/material';
import { ArrowForward as ArrowForwardIcon } from '@mui/icons-material';


export default function CTASection() {
  return (
    <Box className="cta-section">
      <Container maxWidth="lg" className="cta-container">
        <Box className="cta-content">
          <Box className="cta-text">
            <h3 className="cta-title">Ready to Start Your Learning Journey?</h3>
            <p className="cta-description">
              Join thousands of students and transform your career today
            </p>
          </Box>
          <button className="cta-button">
            Enroll Now
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          </button>
        </Box>
      </Container>
    </Box>
  );
}
