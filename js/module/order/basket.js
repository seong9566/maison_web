$( ".optionDesc" ).each(function() {
    var text = $(this).text();
    $(this).text(text.replace('=', '. '));
});