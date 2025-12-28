
const main=document.querySelector("#main");

const finalDate= new Date(2026,10,8).getTime();

setInterval(()=>{
    const currentDate= Date.now();
    
    let diff= (finalDate-currentDate);

    if(diff<=0){
        main.textContent="Happy Diwali 2026";
        return;
    }

    const days= Math.floor( diff/(1000*60*60*24));
    diff %=(1000*60*60*24);

    const hours=Math.floor( diff/(1000*60*60));
    diff %=(1000*60*60);

    const minutes=Math.floor( diff/(1000*60));
    diff %=(1000*60);

    const seconds=Math.floor( diff/(1000));


    main.textContent=`${days}:Days,   ${hours}:Hours,   ${minutes}:Mins,    ${seconds}:Secs `
    
},1000)


