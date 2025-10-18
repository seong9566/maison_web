$( ".faq_box .main_title > span" ).click( function(){
    if (   $( this ).parent().next( ".sub_box" ).css( "display" ) == "none"   ){
        $( this ).parent().addClass( "active" );
        $( this ).parent().next( ".sub_box" ).slideDown( 500 );
    } else { 
        $( this ).parent().removeClass( "active" );
        $( this ).parent().next( ".sub_box" ).slideUp( 500 );
    }
});


$( ".faq_box .sub_title > span" ).click( function(){
    if (   $( this ).parent().next( ".text" ).css( "display" ) == "none"   ){
        $( this ).parent().addClass( "active" );
        $( this ).parent().next( ".text" ).slideDown( 500 );
    } else { 
        $( this ).parent().removeClass( "active" );
        $( this ).parent().next( ".text" ).slideUp( 500 );
    }
});