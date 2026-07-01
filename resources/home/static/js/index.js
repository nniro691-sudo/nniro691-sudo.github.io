/**
 * 首页专用js
 */
layui.use('carousel', function(){
    var carousel = layui.carousel;
    //建造实例
    var Ww=$(window).width();
    var ins = carousel.render({
        elem: '#indexBanner'
        ,width: '100%' 
        ,height: '100%' 
        //,anim: 'updown' //切换动画方式
        ,interval: 5000,
        autoplay: true,
        arrow: 'hover',
    });

    $("#indexBanner").on("touchstart", function (e) {
        var startX = e.originalEvent.targetTouches[0].pageX;//开始坐标X
        $(this).on('touchmove', function (e) {
            arguments[0].preventDefault();//阻止手机浏览器默认事件
        });
        $(this).on('touchend', function (e) {
            var endX = e.originalEvent.changedTouches[0].pageX;//结束坐标X
            e.stopPropagation();//停止DOM事件逐层往上传播
            if (endX - startX > 30) {
                ins.slide("sub"); 
            }
            else if (startX - endX > 30) {
                ins.slide("add"); 
            }
            $(this).off('touchmove touchend');
        });
    });
    
});