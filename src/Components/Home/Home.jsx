import React, { useState } from 'react'
// import { MDBInput } from 'mdb-react-ui-kit';


import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';


function Home() {
  //to hold amount,rate,year,interest
const [amount,setAmount]=useState('');
const [rate,setRate]=useState('')
const [year,setYear]=useState('')
//to calculated interest
const [interest,setInerest]=useState('')

console.log(amount);

console.log(rate);

console.log(year);


//create function to calculate interest
const  handleHome=() =>{
    let output= amount*rate*year/100
    console.log(output);
    setInerest(output)
    
}


//create function to reset the feild
const clear=()=>{
  setAmount('')
  setInerest('')
  setYear('')
  setRate('')
}


  return (
    <div>
         <div className="row">
             
              <div style={{backgroundColor:" #ccffcc",width:"700px",height:"650px", padding:"20px",marginLeft:"300px"}} className="col ">
                  <div style={{backgroundColor:" #80ff80",width:"500px",height:"600px", padding:"20px",marginLeft:"85px",marginTop:"0px"}} className="col ">
                           <h1 style={{textAlign:"center",marginBottom:"0px"}}>simple interest calculator</h1>
                           <h3 style={{textAlign:"center"}}>calculat your simple interst with us</h3>
                            <div style={{backgroundColor:"white",width:'400px',height:"130px",marginLeft:"50px",marginTop:'50px'}} className="row"> <br />
                             <h3 style={{textAlign:"center"}}>&#8377; {interest}</h3> 
                             <h4 style={{textAlign:"center",marginBottom:"30px"}}>your total interest</h4> 
                              </div>
                              <div style={{marginTop:'30px',marginLeft:"50px"}}>
                              
                            <TextField  style={{width:"400px"}}
          id="outlined-read-only-input"
          label="Amount"
          value={amount}
          onChange={(e)=>setAmount(e.target.value)}
          slotProps={{
            input: {
              readOnly: false,
            },
          }}
        />  <br /> <br />
                     <TextField  style={{width:"400px"}}
          id="outlined-read-only-input"
          label="Year"
          value={year}
          onChange={(e)=>setYear(e.target.value)}
          slotProps={{
            input: {
              readOnly: false,
            },
          }}
        />  <br />  <br />
                     <TextField style={{width:"400px"}}
          id="outlined-read-only-input"
          label="Interest"
          value={rate}
          onChange={(e)=>setRate(e.target.value)}
          slotProps={{
            input: {
              readOnly: false,
            },
          }}
        /> 
     
                            </div>  

                           
                            <div className="row">
                              <Button onClick={handleHome} variant="contained"  style={{marginTop:"20px"}}>CALCULATE</Button>
                              <Button onClick={clear} variant="outlined" style={{marginTop:"20px",marginLeft:"300px"}}>RESET</Button>
                            </div>
                           
                           
                       </div>
              </div>
            
         </div>
    </div>
  )
}

export default Home