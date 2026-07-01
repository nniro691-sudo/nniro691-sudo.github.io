$(function() {
    function box_WH_pro (){
        var Ww=$(window).width();
        if(Ww<=1024){
            for (let i = 0; i < $('.right').length; i++) {
                const el = $('.right').eq(i);
                el.parents('.boxInner').prepend(el)
            }
        }else{
            for (let i = 0; i < $('.right').length; i++) {
                const el = $('.right').eq(i);
                el.parents('.boxInner').append(el)
            }
        }
    }
    box_WH_pro ();
    $(window).resize(box_WH_pro);
})