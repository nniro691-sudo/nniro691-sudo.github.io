/**
 * 页面公用js 
 */
! function (w, d) {
    var app = {
        host: window.location.host,
        origin: window.location.origin,
        cdn: './',
        api: '//b-dev-api.51cto.com',
        signApi: '//saas-dev.51cto.com'
    }

    var compare = {
        'b-dev': {
            api: '//b-dev-api.51cto.com',
            signApi: '//saas-dev.51cto.com',
            cdn: '//v1.51cto.com/website-images-dev/home/'
        },
        'b-test': {
            api: '//b-test-api.51cto.com',
            signApi: '//saas-test.51cto.com',
            cdn: '//v1.51cto.com/website-images-dev/home/'
        },
        'b.51cto.com': {
            api: '//b-api.51cto.com',
            signApi: '//saas.51cto.com',
            cdn: '//v1.51cto.com/website-images/home/'
        }
    }
    for (var key in compare) {
        if (app.host.indexOf(key) > -1) {
            app.api = compare[key].api
            app.signApi = compare[key].signApi
            app.cdn = compare[key].cdn
        }
    }

    function Pointer() {
        var scope = this
        this.lock = false
        this.task = []
        this.push = function (type, content) {
            scope.task.push({
                event: type,
                content: content
            })
            if (!scope.lock) {
                scope.run()
            }
        }
        this.run = function () {
            if (!this.task.length) {
                scope.lock = false
                return false;
            }
            scope.lock = true
            var item = scope.task.shift()
            this.request(item, function () {
                scope.run()
            })
        }
        this.request = function (opt, cb) {
            if (!opt.event) {
                return cb && cb();
            }
            var data = {
                type: opt.event,
                content: JSON.stringify(opt.content)
            }
            $.ajax({
                url: app.api + '/report/report/track',
                type: 'POST',
                contentType: 'application/json',
                data: JSON.stringify(data),
                success: function () {
                    cb && cb();
                },
                error: function () {
                    cb && cb();
                }
            })
        }
    }
    app.$pointer = new Pointer()
    w.APP = app
}(window, document);



// layui暴露方法
layui.define(['layer', 'table'], function (exports) {
    var table = layui.table,
        layer = layui.layer;
    exports('layer_success', function (msg) { //函数参数
        layer.msg(msg)
    });


    exports('layer_error', function (msg) {
        layer.msg('请求失败');
    });

    exports('layer_msg', function (msg) {
        layer.msg(msg);
    });
});


/**
 * ajax封装
 * url 发送请求的地址
 * data 发送到服务器的数据，数组存储，如：{"username": "张三", "password": 123456}
 * succCallback 成功回调函数
 * errorCallback 失败回调函数
 * type 请求方式("POST" 或 "GET")， 默认已经设置为 "GET"
 * dataType 预期服务器返回的数据类型，常用的如：xml、html、json、text
 */
$ajax = function (url, ajxType, dataObj, succCallback, errorCallback, isLoading, async) {
    var lay_load;
    var type = ajxType == 1 ? 'GET' : 'POST'
    var data = ajxType == 1 ? dataObj : JSON.stringify(dataObj)
    var baseApi = location.href.indexOf('localhost') > -1 ? '/dev-api' : APP.api

    $.ajax({
        url: baseApi + url,
        type: type,
        data: data,
        dataType: "json",
        contentType: 'application/json',
        async: async ||'true',
        beforeSend: function (xhr) { //开始loading
            lay_load = isLoading && layer.load(2);
            xhr.setRequestHeader("Set-Cookie", "HttpOnly;Secure;SameSite=None")
        },
        complete: function () { //结束loading
            isLoading && layer.close(lay_load);
        },
        success: function (res, status, xhr) {
            isLoading && layer.close(lay_load);
            succCallback ? succCallback(res) : layui.layer_msg(res.message)
        },
        error: function (xhr) {
            console.log(xhr)
            var res = xhr.responseText == '' ? {
                message: '请检查接口url等信息'
            } : JSON.parse(xhr.responseText)
            layer.close(lay_load)
            errorCallback ? errorCallback(res) : layui.layer_msg(res.message || '请求失败')
        },
    })
}

var _hmt = _hmt || [];

$(function () {
    console.log('------加载a标签-----------')
    
    var jrUrl = '?' + window.sessionStorage.getItem('CTO51_REFERE_PARAMS')
    $('.pageTologin').attr('href', APP.signApi + '/#/login' + jrUrl)

    for (let i = 0; i < $('.jumpParames').length; i++) {
        const el = $('.jumpParames').eq(i);
        el.attr('href', el.attr('href') + jrUrl)
    }

    function box_WH() {
        var Ww = $(window).width();
        var Wh = $(window).height();
        if (Ww <= 1024) {
            $('html').css("font-size", Ww / 640 * 100 + 'px');

            if ($('#navContent').length < 1 && $('#nonShowNav').length < 1) {
                var newBox = [
                '<div id="navContent">',
                '    <div class="navTop">',
                '        <a href="/index" class="logoBox">',
                // '            <img src="'+ APP.cdn +'static/img/logo.png" alt="">',
                '        </a>',
                '        ',
                '        <i class="layui-icon layui-icon-close floatRight" id="closeNav"></i>',
                '    </div>',
                '    <i class="line"></i>',
                '    <ul>',
                '        <li>',
                '            <a href="/index">首页</a>',
                '        </li>',
                '        <li>',
                '            <a href="/product">产品介绍</a>',
                '        </li>',
                '        <li>',
                '            <a target="_blank" rel="noreferrer noopener" href="/signup">免费试用</a>',
                '        </li>',
                '        <li>',
                '            <a href="tel:400-101-1651">联系我们：400-101-1651转4</a>',
                '        </li>',
                '    </ul>',
                '</div>'
                ]
                $('.wrapper').prepend(newBox.join(''))
            }


        }
        $('body').fadeIn()
    }
    box_WH();
    $(window).resize(box_WH);


    $('.menuImg').click(function () {
        $('#navContent').animate({
            height: '100vh'
        })
        $('.menuImg').hide().siblings('#closeNav').show()
        $('.menuImg').siblings('.free15').hide()
    });
    $('#closeNav').click(function () {
        $('#navContent').animate({
            height: '0'
        })
        $('.menuImg').show().siblings('#closeNav').hide()
        $('.menuImg').siblings('.free15').show()

    });

    $('.free15').click(function () {
        APP.$pointer.push('beforesignup', {
            url: location.href
        })
    })

    $('.pageTologin').click(function () {
        APP.$pointer.push('beforelogin', {
            url: location.href
        })
    })

    

    setTimeout(function(){
        APP.$pointer.push('views', {url: location.href})
    }, 0);

    // (function (w, d, e, x) {
    //     w[e] = function () {
    //         w.cbk = w.cbk || [];
    //         w.cbk.push(arguments);
    //     }
    //     x = d.createElement('script');
    //     x.async = true;
    //     x.id = 'zhichiScript';
    //     x.src = 'https://www.sobot.com/chat/frame/v2/entrance.js?sysnum=1a1c4db5c29147219e87bb650757e50b';
    //     d.body.appendChild(x);
    // })(window, document, 'zc');

})