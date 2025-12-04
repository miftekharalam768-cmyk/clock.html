document.getElementById("date").innerHTML = new Date().toDateString();


setInterval(() => {
    let hour = new Date().getHours()
    let meridian;

    if(hour>12){
        hour = hour-12;
        meridian = "PM";
    }
    else{
        meridian = "AM"
    }


    let minute = new Date().getMinutes()
    let second = new Date().getSeconds()

    
    document.getElementById("time").innerHTML = hour + ":" + minute + ":" + second +" " +meridian
}, 995)