

import * as React from 'react';

import Avatar from '@mui/material/Avatar';
import {Snackbar} from '@mui/material';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CssBaseline from '@mui/material/CssBaseline';
import FormControlLabel from '@mui/material/FormControlLabel';
// import Divider from '@mui/material/Divider';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import { createTheme, ThemeProvider } from '@mui/material/styles';

// import VisibilityIcon from '@mui/icons-material/Visibility';
// import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

// import ForgotPassword from './components/ForgotPassword';
// import AppTheme from '../shared-theme/AppTheme';
// import ColorModeSelect from '../shared-theme/ColorModeSelect';
// import { GoogleIcon, FacebookIcon, SitemarkIcon } from './components/CustomIcons';

import {AuthContent} from '../contents/AuthContent';

const defaultTheme = createTheme();

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },
  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

const SignInContainer = styled(Stack)(({ theme }) => ({
  height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  minHeight: '100%',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage:
      'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage:
        'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));

export default function Authentication() 
{

  const [username,setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [name,setName] = React.useState("");
  // const [email,setEmail] = React.useState();
const [error,setError] = React.useState("");
const [message,setMessage] = React.useState("");


 const [formState,setFormState]= React.useState(0);
  const [open, setOpen] = React.useState(false);

  const{handleRegister , handleLogin} = React.useContext(AuthContent);

  let handleAuth = async ()=>
    {
    try{
      if(formState === 0){
 let result = await handleLogin(username, password);
      }
      if(formState === 1){
let result = await handleRegister(name ,username, password);
console.log(result);
setUsername("");
setMessage(result);
setOpen(true);
setError(" ");
setFormState(0);
setPassword("");
      }
    }
  
  catch(err){
    console.log(err);
let message = (err.response.data.message);
setError(message);
  }
  }

  // const handleClickOpen = () => {
  //   setOpen(true);
  // };

  // const handleClose = () => {
  //   setOpen(false);
  // };

  // const handleSubmit = (event) => {
  //   if ( passwordError) {  // emailError ||
  //     event.preventDefault();
  //     return;
  //   }

  //   const data = new FormData(event.currentTarget);
  //   console.log({
  //     // email: data.get('email'),
  //     password: data.get('password'),
  //   });
  // };

  // const validateInputs = () => {
  //   // const email = document.getElementById('email');
  //   const password = document.getElementById('password');
  //    const username = document.getElementById('username');
  //     const fullname = document.getElementById('fullname');

  //   let isValid = true;

  //     if (!fullname.value || fullname.value.length < 1) {
  //     setNameError(true);
  //     setNameErrorMessage('Name is required.');
  //     isValid = false;
  //   } else {
  //     setNameError(false);
  //     setNameErrorMessage('');
  //   }

  //    if (!username.value || username.value.length < 1) {
  //     setNameError(true);
  //     setNameErrorMessage('Name is required.');
  //     isValid = false;
  //   } else {
  //     setNameError(false);
  //     setNameErrorMessage('');
  //   }

  //   if (!email.value || !/\S+@\S+\.\S+/.test(email.value)) {
  //     setEmailError(true);
  //     setEmailErrorMessage('Please enter a valid email address.');
  //     isValid = false;
  //   } else {
  //     setEmailError(false);
  //     setEmailErrorMessage('');
  //   }

  //   if (!password.value || password.value.length < 6) {
  //     setPasswordError(true);
  //     setPasswordErrorMessage('Password must be at least 6 characters long.');
  //     isValid = false;
  //   } else {
  //     setPasswordError(false);
  //     setPasswordErrorMessage('');
  //   }

  //   return isValid;
 


  return (
  <ThemeProvider theme={defaultTheme}>
    <CssBaseline />
      <Box  sx={{ display: 'flex',
      flexDirection:'column',
alignItems: 'center',
justifyContent:'center', width:'100%',gap:'2rem'
 }}>
   
         
         <Avatar sx={{ m: 3, bgcolor: 'secondary.main',height:"10rem",width:"10rem" }}>
                        </Avatar>
<Box >
         <Button variant={formState=== 0 ? "conatined":" "}   
         onClick={()=>{
          setFormState(0)
         }} >Sign In </Button>
          <Button variant={formState=== 1 ? "contained":" "} 
          onClick={()=>{
          setFormState(1)
         }}>Sign Up</Button>
         </Box>
         </Box>
          <Box
            component="form"
            // onSubmit={handleSubmit}
            noValidate
            sx={{
              display: 'flex',
              flexDirection: 'column',
              marginTop :'10px',
              marginLeft:'200px',
              width: '80%',
              gap: 2,
            }}>
              
              {formState === 1 ?
              
              <TextField
              id="username"
                name="Full Name"
                placeholder="Enter your Full Name"
                label="Full Name"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value ={name}
                onChange={(e) => setName(e.target.value)}
               
              />:<></>
          }
           
             
              <TextField
                id="username"
                name="userId"
                label="User Id"
                 placeholder="Enter your User Id"
                 autoComplete="userId"
                autoFocus
                required
                fullWidth
                variant="outlined"
                value={username}
               onChange={(e) => setUsername(e.target.value)}

              />
           
            {/* <FormControl>
              <FormLabel htmlFor="email">Email</FormLabel>
              <TextField
                error={emailError}
                helperText={emailErrorMessage}
                id="email"
                type="email"
                name="email"
                placeholder="your@email.com"
                autoComplete="email"
                autoFocus
                required
                fullWidth
                variant="outlined"
                color={emailError ? 'error' : 'primary'}
               
              />
            </FormControl> */}
           
            <FormControl>
              <FormLabel htmlFor="password">Password</FormLabel>
              
              <TextField
                // error={passwordError}
                // helperText={passwordErrorMessage}
                name="password"
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="current-password"
                autoFocus
                required
                fullWidth
                variant="outlined"
                // color={passwordError ? 'error' : 'primary'}
                onChange={(e) => setPassword(e.target.value)}
                />
            </FormControl>
            
          {/* {error && <Typography color="error" variant ="body2">{error}</Typography>} */}

            {/* <FormControlLabel
              control={<Checkbox value="remember" color="primary" />}
              label="Remember me"
            /> */}

               <p style={{ color: "red" }}>{error}</p>

            <Box sx={{display:'flex',justifyContent:'center',width: '100%',alignSelf:'center'}}>
              <Button
              type="button"
              fullWidth
              variant="contained"
              // onClick={validateInputs}
                  sx={{display:'flex',width: '250px',alignSelf:'center'}}
                 onClick={handleAuth}
            >
           {formState === 0 ? "Login" : "Register"}
            </Button>
            {/* <Link
              component="button"
              type="button"
              onClick={handleClickOpen}
              variant="body2"
              sx={{ alignSelf: 'center' }}
            >
              Forgot your password?
            </Link> */}
            </Box>
    <Box  sx={{ display: 'flex',
      flexDirection:'column',
alignItems: 'center',
justifyContent:'center', width:'100%',gap:'2rem'
 }}>
       
       <Typography >
              Don&apos;t have an account?{' '}
              <Link
                href="/material-ui/getting-started/templates/sign-in/"
                variant="body2"
                sx={{lineHeight:'70px', marginLeft:'20px' }}
              >
                 Sign up
              </Link>
            </Typography>
            </Box>
            </Box>

            <Snackbar open={open}
            autoHideDuration={4000}
            message={message}/>
   </ThemeProvider>
  );
}