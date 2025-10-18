$(document).ready(function(){

    //initialising fullpage.js in the jQuery way
    $('#fullpage').fullpage({
        sectionsColor: ['#fff'],
        
        
    });

    // calling fullpage.js methods using jQuery
    $('#moveSectionUp').click(function(e){
        e.preventDefault();
        $.fn.fullpage.moveSectionUp();
    });

    $('#moveSectionDown').click(function(e){
        e.preventDefault();
        $.fn.fullpage.moveSectionDown();
    });
    
    
    
    // Vimeo Player 초기화
    var iframe = document.querySelector('.iframe-video1');
    var player = new Vimeo.Player(iframe);

    var volumeOn = document.querySelector('.volume-on');
    var volumeOff = document.querySelector('.volume-off');

    // 볼륨 켜기 이벤트
    volumeOn.addEventListener('click', function() {
        player.setVolume(1); // 볼륨을 100%로 설정
        volumeOn.style.display = 'none'; // .volume-on을 숨깁니다.
        volumeOff.style.display = 'block'; // .volume-off를 보여줍니다.
    });

    // 볼륨 끄기 이벤트
    volumeOff.addEventListener('click', function() {
        player.setVolume(0); // 볼륨을 0%로 설정
        volumeOn.style.display = 'block'; // .volume-on을 보여줍니다.
        volumeOff.style.display = 'none'; // .volume-off를 숨깁니다.
    });
    
});