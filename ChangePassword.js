function users_changePassword(params) {

    var validationClass = null;

    //-----------------------------
    function init() {
        initEvents();

        validationClass = new validation({
            container: "#changePasswordFormContainer"
        });

    }
    //-----------------------------
    function initEvents() {

        $(".changePasswordBtn").click(function () {
            validationClass.check(function () {
                doChangePassword();
            });
        });

        $("#refreshCaptcha").click(function () {
            doGetCaptcha();
        });
    }
    //-----------------------------
    function doChangePassword() {
        var oldPassword = $("#txtOldPassword").val();
        var newPassword = $("#txtNewPassword").val();
        var confirmPassword = $("#txtConfirmPassword").val();
        var captcha = $("#txtCaptcha").val();
        var hash = $("#hash").val();

        var sendData = {};

        try {

            if (confirmPassword !== newPassword) {
                throw "رمز عبور جدید و تکرار آن باهم مطابقت ندارند";
            }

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

        sendData.oldPassword = oldPassword;
        sendData.newPassword = newPassword;
        sendData.confirmPassword = confirmPassword;
        sendData.captcha = captcha;
        sendData.hash = hash;
        sendData.__RequestVerificationToken = $('input[name="__RequestVerificationToken"]').val();

        $(".changePasswordBtn").addClass("disabled");

        util.ajaxCall(params.address_sa,
            'POST',
            sendData,
            function (result) {
                if (!result.HasError) {

                    util.showModalSuccess("عملیات ویرایش با موفقیت انجام شد",
                        2000,
                        function() {
                            if (params.redirectUri && params.redirectUri != "") {
                                location.href = params.redirectUri;
                            }
                            else {
                                location.reload();
                            }
                        });

                }
                else {
                    util.showModalError(result.ErrorMessage);
                    doGetCaptcha();
                    $(".changePasswordBtn").removeClass("disabled");
                }
            }
            , function (e) {
                util.showModalError("خطایی رخ داده است!!!!");
                doGetCaptcha();
                $(".changePasswordBtn").removeClass("disabled");
            });
    }
    //-----------------------------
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
    //-----------------------------
    init();
    //-----------------------------
}