function UserChangeUsername(params) {

    var validationClass = null;

    //---------------------------------------------------------------
    function init() {

        initEvent();

        validationClass = new validation({
            container: "#changeUsernameFormContainer"
        });

    }
    //---------------------------------------------------------------
    function initEvent() {

        $("a.changeUsername").on("click", function () {
            validationClass.check(function () {
                getConfirm("از ویرایش نام کاربری خود اطمینان دارید؟", function () {
                    changeUsername();
                });
            });
        });

        $("#refreshCaptcha").click(function () {
            doGetCaptcha();
        });

    }
    //---------------------------------------------------------------
    function changeUsername() {
        var username = $("#txtUsername").val();
        var captcha = $("#txtCaptcha").val();
        var hash = $("#hash").val();

        var sendData = {
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
        };
        try {

            if (!captcha) {
                throw "متن عبارت تصادفی را وارد نمایید";
            }

            if (!hash) {
                throw "خطایی در بررسی متن عبارت رخ داده است!";
            }

        } catch (e) {
            util.showModalError(e);
            doGetCaptcha();
            return false;
        }
        sendData.username = username;
        sendData.captcha = captcha;
        sendData.hash = hash;

        $(".changeUsername").addClass("disabled");
        UserProfileIsLock = true;

        util.ajaxCall(params.cua,
            "POST",
            sendData,
            function (result) {
                if (!result.HasError) {

                    util.showModalSuccess("عملیات ویرایش با موفقیت انجام شد، شما خارج می شوید و سپس باید وارد شوید.", 3000, function () {
                        window.location.replace(result.Result);
                    });

                }
                else {
                    util.showModalError(result.ErrorMessage);
                    $(".changeUsername").removeClass("disabled");
                    UserProfileIsLock = false;
                }
            }
            , function () {
                util.showModalError("خطایی رخ داده است!");
                $(".changeUsername").removeClass("disabled");
                UserProfileIsLock = false;
            });

    }
    //---------------------------------------------------------------
    function doGetCaptcha() {
        util.getCaptcha(function (res) {
            var result = res.Result;
            if (result == null || result.hasError) {
                util.showModalError("دریافت کپچا با خطا مواجه شد");
            }
            var $image = $(".captchaImage");
            $image.attr("src", result.CaptchaImage);
            $("#hash").val(result.key);
        });
    }
    //---------------------------------------------------------------
    init();
    //---------------------------------------------------------------
}