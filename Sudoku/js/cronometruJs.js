

let mili = 0;
let sec = 0;
let min = 0;
let intervalId = 0;

 function realTimeCronometru()
{
    
    intervalId = setInterval(function() {
        displayTime()

        mili ++;
        if(mili === 100)
        {
            sec++;
            mili = 0;
        }
        if( sec === 60)
        {
            min++;
            sec = 0;
        }
        if(min === 60)
        {
            alert('Ați jucat mai mult de o oră, vă rugăm să verificați dacă ați completat corect!');
        }

    }, 10);

}

function displayTime()
{
    const miliSec = document.getElementById('milisecunde');
    const secunde = document.getElementById('secunde');
    const minute = document.getElementById('minute');


    miliSec.innerText = mili < 10 ? '0' + mili : mili;;
    secunde.innerText = sec < 10 ? '0' + sec : sec;
    minute.innerText = min < 10 ? '0' + min : min;
}

function pauseCronometre()
{
    clearInterval(intervalId);
    const html = `<div id="pause-overlay" style="display:none; position:fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.5); z-index:1000; display:flex; align-items:center; justify-content:center;">
        <div style="background: white; color: 	#8B0000; padding:40px 60px; border-radius:16px; font-size:2rem; box-shadow:0 0 20px #0003;">
            Break time!<br>
            <br>
            <button onclick="resumeGame()">Resume</button>
        </div>
    </div>`

    document.body.insertAdjacentHTML('beforeend', html);
}

function resumeGame()
{
    const overlay = document.getElementById('pause-overlay');
    if (overlay) {
        overlay.remove();
    }
    realTimeCronometru();
}

function timeLoad()
{
    const time = `${min} : ${sec} : ${mili}`;
    localStorage.setItem('time', time);
    console.log('Time saved:', time);
}


realTimeCronometru();