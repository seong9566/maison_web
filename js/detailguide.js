$(document).ready(function() {
    
    $( ".description-size" ).accordion({
      active: false,
      collapsible: true,
      autoHeight: false
    }).show();
    
    $( "#detailguide" ).accordion({
      active: false,
      collapsible: true,
      autoHeight: false
    }).show();
    
});    



$( ".sizeguide_btn" ).click( function(){
    $( "body" ).css( "overflow","hidden" );
    $( "#top" ).css( "z-index","1" );
    $( "#toggle-right" ).css( "z-index","1" );
    $( ".xans-product-detail .sizeguide_box > .inner" ).css( "display","block" );
    $( ".xans-product-detail .sizeguide_box > .inner" ).animate({ "right":"0" }, 300 );
    $( "..xans-product-detail .sizeguide_box > .back" ).fadeIn( 300 );
});


$( ".xans-product-detail .sizeguide_box > .back" ).click( function(){
    $( "#top" ).css( "z-index","" );
    $( "#toggle-right" ).css( "z-index","99999" );
    $( "body" ).css( "overflow","auto" );
    $( ".xans-product-detail .sizeguide_box > .inner" ).animate({ "right":"-460px" }, 300 );
    $( "..xans-product-detail .sizeguide_box > .back" ).fadeOut( 300 );
});


$( ".xans-product-detail .sizeguide_box > .inner > .close > i" ).click( function(){
    $( "#top" ).css( "z-index","" );
    $( "#toggle-right" ).css( "z-index","99999" );
    $( "body" ).css( "overflow","auto" );
    $( ".xans-product-detail .sizeguide_box > .inner" ).animate({ "right":"-460px" }, 300 );
    $( "..xans-product-detail .sizeguide_box > .back" ).fadeOut( 300 );
});
    