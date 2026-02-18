import React from "react";
import { Container } from "@mui/material";
import { Box, Stack } from "@mui/material";
import { CssVarsProvider } from "@mui/joy/styles";
import Card from '@mui/joy/Card';
import Typography from '@mui/joy/Typography';
import { CardOverflow } from "@mui/joy";
import AspectRatio from "@mui/joy/AspectRatio";
import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveTopUsers } from "./selector";
import { serverApi } from "../../../lib/config";


/* REDUX SLICE & SELECTOR */

const topUsersRetriever = createSelector(
  retrieveTopUsers,
  (topUsers) => ({ topUsers })
);

export default function ActiveUsers() {
  const { topUsers } = useSelector(topUsersRetriever);
  console.log("topUsers:", topUsers);

  // Faqat 6 ta active userni ko'rsatish
  const displayUsers = topUsers ? topUsers.slice(0, 6) : [];

  return(
    <div className="active-users-frame-new">
      <Container maxWidth="xl">
        <Stack className="active-users-main-new">
          <Box className="active-users-header-new">
            <Typography className="active-users-title-new">
              Active Users
            </Typography>
            <Box className="title-underline-new"></Box>
          </Box>
          
          <Stack className="active-users-cards-frame-new">
            <CssVarsProvider>
              {displayUsers.length !== 0 ? (
                displayUsers.map((member) => {
                  const imagePath = `${serverApi}/${member.memberImage}`;
                  return(
                    <Card 
                      key={member._id} 
                      variant="outlined" 
                      className="active-user-card-new"
                      sx={{
                        border: '2px solid var(--primary-color)',
                        borderRadius: '20px',
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
                        boxShadow: '0 6px 20px rgba(253, 183, 20, 0.2)',
                        padding: 0,
                        '&:hover': {
                          transform: 'translateY(-8px) scale(1.02)',
                          boxShadow: '0 12px 35px rgba(253, 183, 20, 0.4)',
                          borderColor: 'var(--primary-dark)',
                        }
                      }}
                    >
                      <CardOverflow sx={{ padding: 0, margin: 0 }}>
                        <AspectRatio 
                          ratio="1"
                          sx={{
                            margin: 0,
                            '& img': {
                              transition: 'all 0.3s ease',
                            },
                            '&:hover img': {
                              transform: 'scale(1.1)',
                            }
                          }}
                        >
                          <img src={imagePath} alt={member.memberNick} />
                        </AspectRatio>
                      </CardOverflow>

                      <CardOverflow 
                        variant="soft"
                        sx={{
                          backgroundColor: '#FFCE5C',
                          padding: '14px 12px',
                          margin: 0,
                        }}
                      >
                        <Typography 
                          className="active-member-nickname-new"
                          sx={{
                            color: '#ffffff',
                            fontWeight: 700,
                            fontSize: '16px',
                            textAlign: 'center',
                            letterSpacing: '0.5px',
                            textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                            margin: 0,
                          }}
                        >
                          {member.memberNick}
                        </Typography>
                      </CardOverflow>
                    </Card>
                  )
                })
              ) : (
                <Box className="active-users-no-data-new">
                  <Typography 
                    sx={{
                      fontSize: '18px',
                      color: 'var(--text-medium)',
                      fontWeight: 600,
                    }}
                  >
                    Popular users are not available!
                  </Typography>
                </Box>
              )}
            </CssVarsProvider>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}