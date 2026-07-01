/**
 * 登录js 
 */
var search_sign = window.sessionStorage.getItem('CTO51_REFERE_PARAMS')//注册加参数，记录页面URL参数

// 监听号码输入
function changePhone(params) {
    var regFlag = Validator.element($("input[name='phone']"))
    if(regFlag){
        $('#v1_sn_sendcode').removeClass('layui-disabled')
    }else{
        $('#v1_sn_sendcode').addClass('layui-disabled')
    }
}

// 点击验证码按钮
// 20210120 添加验证码重复点击事件
function getcode(this_) {
    // 1.人机校验
    // 2.手机号重复校验
    // 3.获取验证码，倒数
    if($(this_).hasClass('layui-disabled')) return false

    var regFlag = Validator.element($("input[name='phone']"))
    var tel = $("input[name='phone']").val()

    if (regFlag) {
        if(window.getcode_CLICK_LOCK){
            return false
        }
        window.getcode_CLICK_LOCK = true
        ajax_nvc(getNVCVal(), tel)
    }

}

function ajax_nvc (nvcValue, tel) {
    nvcReset()

    $ajax('/afscheck', 2, {
        "data": nvcValue
    }, function (res) {
        if(res.errCode == 0){
            if(res.data == 400 || res.data == 600) {
                //唤醒滑动验证
                getNC().then(function(){
                    _nvc_nc.upLang('cn', {
                        _startTEXT: "请按住滑块，拖动到最右边",
                        _yesTEXT: "验证通过",
                        _error300: "哎呀，出错了，点击<a href=\"javascript:__nc.reset()\">刷新</a>再来一次",
                        _errorNetwork: "网络不给力，请<a href=\"javascript:__nc.reset()\">点击刷新</a>",
                    })
                    _nvc_nc.reset()
                })
            }else if (res.data == 200) {
                //注册成功
                nvcReset()
                ajax_getCode(tel)
            } else if (res.data == 800) {
                // 解锁点击获取验证码事件
                window.getcode_CLICK_LOCK = false
                //直接拦截
                nvcReset()
                layui.layer_msg('人机校验失败，劝你善良')
            }
        }else{
            // 解锁点击获取验证码事件
            window.getcode_CLICK_LOCK = false
            layui.layer_msg(res.message || '人机校验失败，劝你善良')
        }
    })
}
// ajax请求验证码
function ajax_getCode(tel) {
    $ajax('/account/exists', 1, {
        'account': tel
    }, function (res,status,xhr) { // 账号查库
        if(res.errCode == 0){
            if(!res.data){
                $ajax('/sms/code', 2, {
                    'mobile': tel
                }, function () { // 请求验证码
                    $('#v1_sn_sendcode').addClass('layui-disabled')
                    // 倒数59
                    var time = 59;
                    $('#v1_sn_sendcode').text(time + 's')
                    var timeInterval = setInterval(function(){
                        if (time == 0) {
                            $('#v1_sn_sendcode').text('获取验证码')
                            $('#v1_sn_sendcode').removeClass('layui-disabled')
                            // 解锁点击获取验证码事件
                            window.getcode_CLICK_LOCK = false
                            clearInterval(timeInterval);
                        } else {
                            time--
                            $('#v1_sn_sendcode').text(time + 's')
                        }
                    }, 1000);
                },function(err){
                    // 解锁点击获取验证码事件
                    window.getcode_CLICK_LOCK = false
                })
            }else{
                // 解锁点击获取验证码事件
                window.getcode_CLICK_LOCK = false
                layui.layer_msg('您的手机号已经注册')
            }
        }else{
            // 解锁点击获取验证码事件
            window.getcode_CLICK_LOCK = false
            layui.layer_msg(res.message)
        }
        
    }, function (res) {
        // 解锁点击获取验证码事件
        window.getcode_CLICK_LOCK = false
        layui.layer_msg(res.message )
    })
}
// 校验验证码 (立即注册按钮)
function checkCode(this_) {
    var regTel = Validator.element($("input[name='phone']"))
    var regCode = Validator.element($("input[name='code']"))
    if (regTel && regCode) {
        var tel = $("input[name='phone']").val()
        var code = $("input[name='code']").val()
        $ajax('/code/verification', 1, {
            account: tel,
            code: code
        }, function (res) { // 校验验证码
            if(res.errCode == -1){
                layui.layer_msg(res.message )
            }else{
                $ajax('/user/potential/customer', 2, {
                    'phone': tel,
                    'code': code,
                    'urlParams': search_sign
                }, function () {}, function(){}) // 保存电话号

                APP.$pointer.push('validatephone',{url: location.href, phone: tel})
    
                $('.checkCodeBox').hide()
                $('.signupSecond').fadeIn()
                $('.codeBtn').hide()
                $('input[name="phone"]').attr('disabled', true).addClass('layui-disabled')
                $('input[name="code"]').attr('disabled', true).addClass('layui-disabled')
            }
        }, function(res) {
            layui.layer_msg(res.message )
        }, true, true)
    }
}



submitHandle_lock = false

function submitHandle(data) {
    if(submitHandle_lock){
        return false
    }
    var isTrue = $('#formId').valid();
    var Ww=$(window).width();
    if(Ww>1024){
        // if(!$('#scale').val().length){
        //     $('#scale').siblings('.error_').show()
        //     isTrue = false
            
        // }
        // if(!$('#business').val().length){
        //     $('#business').siblings('.error_').show()
        //     isTrue = false
        // }
    }
    if (isTrue) {
        submitHandle_lock = true
        /// 判断是否移动端
    var isMobile = function (){
        if (/(iPhone|iPad|iPod|iOS|Android)/i.test(navigator.userAgent)) { //移动端
            return true
        }
        return false
    }
        $ajax('/user/companies/official ', 2, data, function (res) { // 提交注册
            if(res.errCode == 0){
                APP.$pointer.push('signup',{url: location.href, phone: data.phone})
                if(isMobile()){
                    window.scrollTo(0, 0);
                    layer.alert('恭喜注册完成！请用电脑浏览器访问 https://saas.51cto.com/  进行体验。',{
                        title: '',
                        closeBtn: 0,
                        maxWidth: 260,
                        btnAlign: 'c',
                        yes: function(index){
                            layer.close(index);
                            window.location.href = '/index'
                        }
                    })
                    return false
                }
                
                 //自动登录
                $ajax('/login', 2, {
                    username: data.phone,
                    password: data.password,
                    type: 'password'
                }, function (res) {
                    if(res.errCode == 0){
                        Cookies.set('51CTO_ATHENA_TOKEN',res.data.token_type + ' ' + res.data.access_token
                        ,{domain: '51cto.com'})
                        window.location.href = APP.signApi + '/learner.html'
                    }else{
                        layui.layer_msg(res.message)
                    }
                },null, true)
            }else{
                layui.layer_msg(res.message || '注册失败')
            }
            submitHandle_lock = false
        }, function(res){
            submitHandle_lock = false
            layui.layer_msg(res.message || '请求失败')
        }, true, true)
    }
}



// validate
Validator = $("#formId").validate({
    onfocusout: function (element) {
        $(element).valid();
    },
    onsubmit: true,
    errorPlacement : function(error, element) {
        if (element.is(':radio') || element.is(':checkbox')) { // 如果是radio或checkbox
            error.appendTo(element.parent()); // 将错误信息添加当前元素的父结点后面
        } else {
            error.insertAfter(element);
        }
    },
    rules: {
        phone: {
            required: true,
            isPhone: true,
        },
        code: {
            required: true,
        },
        password: {
            required: true,
            isPassword: true,
        },
        admins_name: {
            required: true,
        },
        name: {
            required: true,
        },
        // business: {
        //     required: true,
        // },
        // scale: 'required',
        admins_email: {
            required: true,
            isEmail: true
        },
        agree: 'required',
    },
    messages: {
        phone: {
            required: '请输入正确的手机号',
        },
        code: {
            required: '请输入验证码',
        },
        password: {
            required: '密码长度8-32位，支持英文，数字，特殊字符！@#￥%.<>?&*（）',
        },
        admins_name: {
            required: '请输入联系人姓名',
        },
        name: {
            required: '请输入企业名称',
        },
        // business: {
        //     required: '请选择行业',
        // },
        // scale: '请选择公司规模',
        admins_email: {
            required: '请输入你的企业邮箱',
        },
        agree: '请接受服务条款',
    }

})

;
! function () {
    var layer = layui.layer,
        form = layui.form;

    // 监听select
    // form.on('select(select_business)', function(data){
    //     if(!data.value.length){
    //         $(data.elem).siblings('.error_').show()
    //     }else{
    //         $(data.elem).siblings('.error_').hide()
    //     }
    // })
    // form.on('select(select_scale)', function(data){
    //     if(!data.value.length){
    //         $(data.elem).siblings('.error_').show()
    //     }else{
    //         $(data.elem).siblings('.error_').hide()
    //     }
    // })


    //监听提交
    form.on('submit(formSubmit)', function (data) {
        var regTel = $("#agree").is(':checked');
        if(regTel){
            var params = data.field
            var admins = {
                "email": params.admins_email,
                "name": params.admins_name,
                "password": params.password,
                "gender": 1,
                "phone": params.phone,
            }
            params.admins = [admins];
            params.urlParams = search_sign
            submitHandle(params)
        }else{
            $("#formId").valid()
        }
        return false;
    });

    // 密码睁眼闭眼
    $('.passImg').click(function(){
        if($(this).hasClass('pass_text')){
            $(this).siblings('#passIpt')[0].type = 'password'
            $('.pass_no').show().siblings('.pass_text').hide()
        }else{
            $(this).siblings('#passIpt')[0].type = 'text'
            $('.pass_no').hide().siblings('.pass_text').show()
        }
    })

    var Ww=$(window).width();
    if(Ww<=1024){
        // H5 select 选择变色
        $('select').attr('lay-ignore', true)
        var unSelected = "#999";
        var selected = "#333";
        $("select").css("color", unSelected);
        $("option").css("color", selected);
        $("select").change(function () {
            var selItem = $(this).val();
            if (selItem == '') {
                $(this).css("color", unSelected);
                $(this).siblings('.error_').show()
            } else {
                $(this).css("color", selected);
                $(this).siblings('label.error_').hide().siblings('label.error').hide()
            }
        });
    }else{
        $('select').removeAttr('lay-ignore')

        form.render('select')
    }


    $('#v1_sn_sendcode').click(function () {
        getcode(this)
    })

    // 判断是否登录态，一登录不允许再注册
    var token = Cookies.get('51CTO_ATHENA_TOKEN',{domain: '51cto.com'})
    if(token){
        console.log(token)
        window.location.href = APP.signApi + '/#/login'
    }
}();