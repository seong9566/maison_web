function gogoNew(no)
{
    window.open(gogo[no]);
}
function gogoSelf(no)
{
    location.href = gogo[no];
}


var IsSlidesScroll = false;
$(document).ready(function(){ 
    
    scrollTopProc();
    
    $( window ).scroll(function() {
      if($(window).scrollTop() == 0) {
         $( ".scrollTop" ).fadeOut();
      }
      else {
         $( ".scrollTop" ).fadeIn();
      }
      scrollTopProc();
        
    });
    
    $("#member_id, #member_passwd, #order_name, #order_id1, #order_id2, #order_password").live("focus",function() {
        $(this).css("background-image", "url('')");
    }); 
    $("#toggle").click(function() {
        $("#wrap_dialog").toggle();
        $(this).toggleClass("open");
        $("#loginpopup").toggleClass("opened");
    });
    $("#loginpopup, #wrap_dialog").bind("mousewheel", function() {
        return false;
    });

    $("#toggle-right").click(function() {
        $(this).toggleClass("open");
        $("#right").toggleClass("opened");
    });
});



function scrollTopProc() {
    if($(this).scrollTop() > 1) {
        $(".topbg_back").fadeIn();
        $("#toplogo").removeClass("big");
        $("#toplogo").addClass("small");
        $("#menubar").addClass("flexible");
    }
    else {
        $(".topbg_back").fadeOut();
        $("#toplogo").addClass("big");
        $("#toplogo").removeClass("small");
        $("#menubar").removeClass("flexible");
    }

}


$(function() {
    $('#toparea, #bottomarea').click(function() {
      if (location.pathname.replace(/^\//,'') == this.pathname.replace(/^\//,'') && location.hostname == this.hostname) {
        var target = $(this.hash);
        target = target.length ? target : $('[name=' + this.hash.slice(1) +']');
        if (target.length) {
          $('html, body').animate({
            scrollTop: target.offset().top
          }, 500);
          return false;
        }
      }
    });
});