$( ".myshop_tab li.left" ).click( function(){
    $( ".myshop_tab li.left" ).addClass( "active" );
    $( ".myshop_tab li.right" ).removeClass( "active" );
    $( ".myshop_order" ).css( "display","block" );
    $( ".myshop_detail" ).css( "display","none" );
});
$( ".myshop_tab li.right" ).click( function(){
    $( ".myshop_tab li.left" ).removeClass( "active" );
    $( ".myshop_tab li.right" ).addClass( "active" );
    $( ".myshop_order" ).css( "display","none" );
    $( ".myshop_detail" ).css( "display","block" );
});