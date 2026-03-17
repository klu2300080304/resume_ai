import { Container, Typography } from "@mui/material";

export default function Dashboard(){

  return(

    <Container sx={{marginTop:"50px"}}>

      <Typography variant="h4">
        Dashboard
      </Typography>

      <Typography sx={{marginTop:"20px"}}>
        Your saved resumes will appear here.
      </Typography>

    </Container>

  );

}