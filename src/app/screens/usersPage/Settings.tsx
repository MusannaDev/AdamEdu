import { Box, Typography, Avatar, IconButton, TextField, Button as MuiButton } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import useGlobals from "../../hooks/useGlobal";
import { useState } from "react";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import { Messages, serverApi } from "../../../lib/config";
import MemberService from "../../services/MemberService";
import "../../../css/userPage.css"

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [ memberImage, setMemberImage ] = useState<string>(
    authMember?.memberImage 
      ? `${serverApi}/${authMember.memberImage}`
      : "/icons/default-user.svg"
  );

  const [ memberUpdateInput, setMemberUpdateInput ] = 
    useState<MemberUpdateInput>({
      memberNick: authMember?.memberNick,
      memberPhone: authMember?.memberPhone,
      memberAddress: authMember?.memberAddress,
      memberDesc: authMember?.memberDesc,
      memberImage: authMember?.memberImage,
    }
  );

  /* HANDLERS */

  const memberNickHandler = (e: T) => {
    memberUpdateInput.memberNick = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  }

  const memberPhoneHandler = (e: T) => {
    memberUpdateInput.memberPhone = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  }

  const memberAddressHandler = (e: T) => {
    memberUpdateInput.memberAddress = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  }

  const memberDescriptionHandler = (e: T) => {
    memberUpdateInput.memberDesc = e.target.value;
    setMemberUpdateInput({ ...memberUpdateInput });
  }

  const handleSubmitButton = async () => {
    try{
      if (
        memberUpdateInput.memberNick ==="" ||
        memberUpdateInput.memberPhone ==="" ||
        memberUpdateInput.memberAddress ==="" ||
        memberUpdateInput.memberDesc ==="" 
      ) {
        throw new Error(Messages.error3)
      }

      const member = new MemberService();
      const result = await member.updateMember(memberUpdateInput);
      setAuthMember(result);
      await sweetTopSmallSuccessAlert("Modified successfully!", 700);
    } catch(err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  }

  const handleImageViewer = (e: T) => {
    const file = e.target.files[0];
    console.log("file:", file);

    const fileType = file.type,
      validateImageTypes = ["image/jpg", "image/jpeg", "image/png"];

    if(!validateImageTypes.includes(fileType)) {
      sweetErrorHandling(Messages.error5).then();
    } else {
      if(file) {
        memberUpdateInput.memberImage = file;
        setMemberUpdateInput({ ...memberUpdateInput});
        setMemberImage(URL.createObjectURL(file));
      }
    }
  } 


  return (
    <Box className="settings-container-new">
      {/* IMAGE UPLOAD SECTION */}
      <Box className="settings-image-section-new">
        <Box className="image-upload-card-new">
          <Box className="avatar-wrapper-new">
            <Avatar
              src={memberImage}
              alt="Profile"
              className="profile-avatar-new"
              sx={{ 
                width: 160, 
                height: 160,
                border: '4px solid var(--primary-color)',
                boxShadow: '0 8px 24px rgba(37, 99, 235, 0.2)'
              }}
            />
            <IconButton
              className="camera-button-new"
              component="label"
              sx={{
                position: 'absolute',
                bottom: 8,
                right: 8,
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                width: 48,
                height: 48,
                '&:hover': {
                  backgroundColor: 'var(--primary-dark)',
                  transform: 'scale(1.1)',
                },
                boxShadow: '0 4px 16px rgba(37, 99, 235, 0.4)',
                transition: 'all 0.3s ease',
              }}
            >
              <PhotoCameraIcon />
              <input type="file" hidden onChange={handleImageViewer} />
            </IconButton>
          </Box>
          
          <Box className="upload-info-new">
            <Typography variant="h6" className="upload-title-new">
              Upload Profile Picture
            </Typography>
            <Typography variant="body2" className="upload-subtitle-new">
              JPG, JPEG, PNG formats only
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* FORM SECTION */}
      <Box className="settings-form-section-new">
        {/* USERNAME */}
        <Box className="form-group-new">
          <Typography variant="subtitle1" className="form-label-new">
            Username
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Enter your username"
            value={memberUpdateInput.memberNick || ''}
            name="memberNick"
            onChange={memberNickHandler}
            className="modern-input-new"
            InputProps={{
              sx: {
                borderRadius: '16px',
                backgroundColor: '#ffffff',
                '& fieldset': {
                  borderColor: 'var(--primary-color)',
                  borderWidth: '2px',
                },
                '&:hover fieldset': {
                  borderColor: 'var(--primary-dark)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'var(--primary-color)',
                  borderWidth: '3px',
                },
              }
            }}
          />
        </Box>

        {/* PHONE AND ADDRESS */}
        <Box className="form-row-new">
          <Box className="form-group-new">
            <Typography variant="subtitle1" className="form-label-new">
              Phone Number
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Enter phone number"
              value={memberUpdateInput.memberPhone || ''}
              name="memberPhone"
              onChange={memberPhoneHandler}
              className="modern-input-new"
              InputProps={{
                sx: {
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  '& fieldset': {
                    borderColor: 'var(--primary-color)',
                    borderWidth: '2px',
                  },
                  '&:hover fieldset': {
                    borderColor: 'var(--primary-dark)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: 'var(--primary-color)',
                    borderWidth: '3px',
                  },
                }
              }}
            />
          </Box>

          <Box className="form-group-new">
            <Typography variant="subtitle1" className="form-label-new">
              Address
            </Typography>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Enter your address"
              value={memberUpdateInput.memberAddress || ''}
              name="memberAddress"
              onChange={memberAddressHandler}
              className="modern-input-new"
              InputProps={{
                sx: {
                  borderRadius: '16px',
                  backgroundColor: '#ffffff',
                  '& fieldset': {
                    borderColor: 'var(--primary-color)',
                    borderWidth: '2px',
                  },
                  '&:hover fieldset': {
                    borderColor: 'var(--primary-dark)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: 'var(--primary-color)',
                    borderWidth: '3px',
                  },
                }
              }}
            />
          </Box>
        </Box>

        {/* DESCRIPTION */}
        <Box className="form-group-new">
          <Typography variant="subtitle1" className="form-label-new">
            About Me
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={5}
            variant="outlined"
            placeholder="Tell us about yourself..."
            value={memberUpdateInput.memberDesc || ''}
            name="memberDesc"
            onChange={memberDescriptionHandler}
            className="modern-textarea-new"
            InputProps={{
              sx: {
                borderRadius: '16px',
                backgroundColor: '#ffffff',
                '& fieldset': {
                  borderColor: 'var(--primary-color)',
                  borderWidth: '2px',
                },
                '&:hover fieldset': {
                  borderColor: 'var(--primary-dark)',
                },
                '&.Mui-focused fieldset': {
                  borderColor: 'var(--primary-color)',
                  borderWidth: '3px',
                },
              }
            }}
          />
        </Box>

        {/* SAVE BUTTON */}
        <Box className="form-actions-new">
          <MuiButton
            variant="contained"
            color="primary"
            size="large"
            onClick={handleSubmitButton}
            className="save-button-new"
            sx={{
              borderRadius: '16px',
              padding: '14px 56px',
              textTransform: 'none',
              fontSize: '17px',
              fontWeight: 700,
              backgroundColor: 'var(--primary-color)',
              border: '2px solid var(--primary-color)',
              boxShadow: '0 6px 20px rgba(37, 99, 235, 0.4)',
              '&:hover': {
                backgroundColor: 'var(--primary-dark)',
                borderColor: 'var(--primary-dark)',
                boxShadow: '0 8px 28px rgba(37, 99, 235, 0.5)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Save Changes
          </MuiButton>
        </Box>
      </Box>
    </Box>
  );
}