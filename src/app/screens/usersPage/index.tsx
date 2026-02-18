import { Box, Container, Stack, Typography, IconButton, Divider, Card, CardContent } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TelegramIcon from "@mui/icons-material/Telegram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PersonIcon from "@mui/icons-material/Person";
import { Settings } from "./Settings";
import "../../../css/userPage.css";
import { useHistory } from "react-router-dom";
import useGlobals from "../../hooks/useGlobal";
import { serverApi } from "../../../lib/config";
import { MemberType } from "../../../lib/enums/member.enum";

export default function UserPage() {
  const history = useHistory();
  const { authMember } = useGlobals();

  if(!authMember) history.push("/");
  return (
    <div className="user-page-modern-new">
      <Container maxWidth="xl">
        <Stack className="user-page-wrapper-new">
          {/* LEFT SECTION - SETTINGS */}
          <Box className="user-page-left-new">
            <Card className="settings-card-new" elevation={0}>
              <Box className="settings-header-new">
                <PersonIcon className="header-icon-new" />
                <Typography variant="h4" className="settings-title-new">
                  Profile Settings
                </Typography>
              </Box>
              <Divider className="divider-primary" />
              <CardContent className="settings-content-new">
                <Settings />
              </CardContent>
            </Card>
          </Box>

          {/* RIGHT SECTION - PROFILE PREVIEW */}
          <Box className="user-page-right-new">
            <Card className="profile-preview-card-new" elevation={0}>
              <Box className="profile-header-bg-new">
                <Box className="gradient-overlay-new" />
              </Box>
              
              <Box className="profile-content-new">
                {/* Avatar Section */}
                <Box className="profile-avatar-section-new">
                  <Box className="avatar-container-new">
                    <img
                      src={
                        authMember?.memberImage 
                          ? `${serverApi}/${authMember.memberImage}` 
                          : "/icons/default-user.svg"
                      }
                      className="profile-avatar-img-new"
                      alt="user"
                    />
                    <Box className="avatar-badge-new">
                      <img 
                        src={
                          authMember?.memberType === MemberType.ADMIN 
                          ? "/icons/admin.svg"
                          : "/icons/user-badge.svg"
                        }  
                        alt="badge"
                        className="badge-icon-new"
                      />
                    </Box>
                  </Box>
                </Box>

                {/* User Info */}
                <Box className="profile-info-new">
                  <Typography variant="h4" className="profile-name-new">
                    {authMember?.memberNick}
                  </Typography>
                  <Typography variant="body1" className="profile-role-new">
                    {authMember?.memberType}
                  </Typography>
                  
                  <Box className="profile-location-new">
                    <LocationOnIcon className="location-icon-new" />
                    <Typography variant="body1" className="location-text-new">
                      {authMember?.memberAddress || "No address"}
                    </Typography>
                  </Box>
                </Box>

                <Divider className="profile-divider-new" />

                {/* Social Media */}
                <Box className="social-media-section-new">
                  <Typography variant="h6" className="social-title-new">
                    Connect With Me
                  </Typography>
                  <Box className="social-icons-new">
                    <IconButton className="social-icon-new facebook-new">
                      <FacebookIcon />
                    </IconButton>
                    <IconButton className="social-icon-new instagram-new">
                      <InstagramIcon />
                    </IconButton>
                    <IconButton className="social-icon-new telegram-new">
                      <TelegramIcon />
                    </IconButton>
                    <IconButton className="social-icon-new youtube-new">
                      <YouTubeIcon />
                    </IconButton>
                  </Box>
                </Box>

                <Divider className="profile-divider-new" />

                {/* Description */}
                <Box className="profile-description-new">
                  <Typography variant="h6" className="description-title-new">
                    About Me
                  </Typography>
                  <Typography variant="body1" className="description-text-new">
                    {authMember?.memberDesc || "No description"}
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Box>
        </Stack>
      </Container>
    </div>
  );
}