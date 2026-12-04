const fs=require('fs');
//using non-blocking code- managed by the event loop

fs.readFile("data.txt", encoding="utf-8", (err, data)=>{
    if(err){
        console.log("Error in reading the file", err);
    } else {
        console.log(data);
    }
});


fs.writeFile("employee.txt", "Employee name is John and he is working in the IT department", (err)=>{
    if(err){
        console.log("Error in writing the file", err);  
    } else {
        console.log("File written successfully");
    }
});


fs.appendFile("employee.txt", " and he is a senior software engineer", (err)=>{
    if(err){
        console.log("Error in appending to the file", err);
    } else {
        console.log("Data appended successfully");
    }
});

