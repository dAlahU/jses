function getConsulationData() {
    var n = {},
        t = $('input[name="__RequestVerificationToken"]').val(),
        i = $("#chbNewsLetter").is(":checked");
    return n.__RequestVerificationToken = t, n.name = $("#txtName").val(), n.email = $("#txtEmail").val(), n.tel = $("#txtTel").val(), n.title = $("#txtTitle").val(), n.estimateTime = $("#txtEstimatedTime").val(), n.budget = $("#txtBudget").val(), n.requiredServices = $("#txtRequiredServices").val(), n.newsletter = i, n
}

function getNewsletterData() {
    var n = {},
        t = $('input[name="__RequestVerificationToken"]').val();
    return n.__RequestVerificationToken = t, n.email = $("#txtNewsletterEmail").val(), n
}

function refreshCaptcha() {
    $("#captchaImg").attr("src", "/Home/Captcha?t=" + (new Date).getTime())
}

function loadAjaxPage(n, t, i, r, u) {
    $.ajax({
        type: i || "GET",
        url: n,
        dataType: "html",
        data: r,
        cache: !1,
        beforeSend: function() {
            t != undefined && t.html('<h1><i class="fa fa-cog fa-spin"><\/i> درحال بارگذاری...<\/h1>')
        },
        success: function(n) {
            t != undefined && t.css({
                opacity: "0.0"
            }).html(n).delay(50).animate({
                opacity: "1.0"
            }, 300);
            u != undefined && u(n)
        },
        error: function() {
            t != undefined && t.html('<h4 style="margin-top:10px; display:block; text-align:left"><i class="fa fa-warning txt-color-orangeDark"><\/i> Error 404! Page not found.<\/h4>')
        },
        "async": !0
    })
}

function loadScript(n, t) {
    if (jsArray[n]) t && t();
    else {
        jsArray[n] = !0;
        var r = document.getElementsByTagName("body")[0],
            i = document.createElement("script");
        i.type = "text/javascript";
        i.src = n;
        i.onload = t;
        r.appendChild(i)
    }
}

function checkURL() {
    var n = location.hash.replace(/^#/, ""),
        i, r, t;
    container = $("#content");
    n ? ($("#leftsidebar li.active").removeClass("active"), $('#leftsidebar li:has(a[href="' + n + '"])').addClass("active"), i = $('#leftsidebar a[href="' + n + '"]').attr("title"), document.title = i || document.title, loadAjaxPage(n + location.search, container)) : (r = $('#leftsidebar > ul > li:first-child > a[href!="#"]'), t = r.attr("href"), t != undefined && (window.location.hash = t))
}

function showNotif(n, t, i, r, u, f, e) {
    var o = {};
    if (o.rtl = !0, o.title = n, o.message = t, r && (o.backgroundColor = r), o.position = u ? u : "topRight", i) switch (i) {
        case "error":
            iziToast.error(o);
            break;
        case "warning":
            iziToast.warning(o);
            break;
        case "success":
            iziToast.success(o);
            break;
        case "info":
            iziToast.info(o);
            break;
        default:
            iziToast.info(o)
    } else iziToast.show(o);
    f && setTimeout(function() {
        e && e()
    }, f)
}

function validateEmail(n) {
    return /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(n)
}

function getConfirm(n, t, i, r, u) {
    var f = "btn btn-primary ",
        e = "btn btn-default ",
        o, s;
    r && r != "" && (f += r);
    u && u != "" && (e += u);
    o = "آیا از انجام عملیات اطمینان دارید؟";
    $("#confirmationModal").length <= 0 && (s = "<div id='confirmationModal' class='modal fade' tabindex='-1' role='dialog'>                          <div class='modal-dialog' role='document' style='direction:rtl !important'>                            <div class='modal-content'>                              <div class='modal-header'>                                <button type='button' class='close' data-dismiss='modal' aria-label='Close'><span aria-hidden='true'>&times;<\/span><\/button>                                <h4 class='modal-title'>توجه<\/h4>                              <\/div>                              <div class='modal-body'>                                <p>" + (n || o) + "<\/p>                              <\/div>                              <div class='modal-footer'>                                <a id='confirmModalBtnConfirm' class='" + f + "'>بلی<\/a>                                <a id='confirmModalBtnReject'  class='" + e + "' data-dismiss='modal'>خیر<\/a>                              <\/div>                            <\/div>                          <\/div>                        <\/div>", $("body").append(s));
    $("#confirmationModal").modal("show");
    $("body").on("click", "#confirmModalBtnConfirm", function() {
        t && t();
        $("#confirmationModal").modal("hide")
    });
    $("#confirmationModal").on("hide.bs.modal", function() {
        $("body").off("click", "#confirmModalBtnConfirm");
        $("body").off("click", "#confirmModalBtnReject");
        i && i();
        $("#confirmationModal").remove()
    })
}

function formatCurrency(n) {
    if (n.toString().length > 3) {
        for (n = n.replaceAll(",", ""), customizeCurrency = "", temp = n.toString(), len1 = temp.length, counter = 0, i1 = len1; i1 > 0; i1--) counter += 1, counter == 3 && i1 != 1 ? (customizeCurrency += temp.charAt(i1 - 1) + ",", counter = 0) : customizeCurrency += temp.charAt(i1 - 1);
        return reverseString(customizeCurrency)
    }
    return n.toString()
}

function reverseString(n) {
    return n.split("").reverse().join("")
}

function loadDots() {
    particlesJS("particles-js", {
        particles: {
            number: {
                value: 200,
                density: {
                    enable: !0,
                    value_area: 800
                }
            },
            color: {
                value: "#d5cdff"
            },
            shape: {
                type: "circle",
                stroke: {
                    width: 0,
                    color: "#000000"
                },
                polygon: {
                    nb_sides: 5
                }
            },
            opacity: {
                value: .5,
                random: !1,
                anim: {
                    enable: !1,
                    speed: 1,
                    opacity_min: .1,
                    sync: !1
                }
            },
            size: {
                value: 3,
                random: !0,
                anim: {
                    enable: !1,
                    speed: 40,
                    size_min: .1,
                    sync: !1
                }
            },
            line_linked: {
                enable: !0,
                distance: 150,
                color: "#d5cdff",
                opacity: .4,
                width: 1
            },
            move: {
                enable: !0,
                speed: 1,
                direction: "none",
                random: !1,
                straight: !1,
                out_mode: "out",
                bounce: !1,
                attract: {
                    enable: !1,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: {
                    enable: !1
                },
                onclick: {
                    enable: !1
                },
                resize: !0
            }
        },
        retina_detect: !0
    })
}
$(function() {
    function n() {
        $("#captchaImgContact").length > 0 && $("#captchaImgContact").attr("src", "/Home/Captcha?t=" + (new Date).getTime())
    }
    $(".audience-button-container a").click(function() {
        $(".audience-button-container").find("a.active").removeClass("active");
        $("#audience-content").find("div.active").removeClass("active");
        $("#audience-content").find(".audience-content-action.active").removeClass("active");
        $(this).addClass("active");
        var n = $(this).attr("data-target");
        return $("#" + n).find(".audience-content").addClass("active"), $("#" + n).find(".audience-content-action").addClass("active"), !1
    });
    $(".team-item a").click(function() {
        $(".team-container").find("a.active").removeClass("active");
        $("#team-content-container").find("div.active").removeClass("active");
        $(this).addClass("active");
        var n = $(this).attr("data-target");
        return $("#" + n).addClass("active"), !1
    });
    $("#txtTel,#txtBudget").keydown(function(n) {
        $.inArray(n.keyCode, [46, 8, 9, 27, 13, 110, 190]) !== -1 || n.keyCode === 65 && (n.ctrlKey === !0 || n.metaKey === !0) || n.keyCode >= 35 && n.keyCode <= 40 || (n.shiftKey || n.keyCode < 48 || n.keyCode > 57) && (n.keyCode < 96 || n.keyCode > 105) && n.preventDefault()
    });
    $("#subscribeNewsletter").click(function() {
        function i(n) {
            showNotif("خطا!", n, "error")
        }

        function r() {}
        var u = $(this),
            t = getNewsletterData();
        if (t.email) r();
        else return i("لطفا ایمیل را وارد نمایید"), !1;
        if (validateEmail(t.email)) r();
        else return i("آدرس ایمیل وارد شده معتبر نمی باشد"), !1;
        $.ajax({
            url: "/Service/ValidateSubscribeNewsletter",
            type: "POST",
            data: t,
            success: function(t) {
                console.log(t);
                t.HasError ? showNotif("خطا!", t.ErrorMessage, "error") : ($("#doSubmit").attr("action", "newsletter"), n(), $("#captchaModal").modal())
            }
        })
    });
    $("#requestConsulation").click(function() {
        function i(n) {
            showNotif("خطا!", n, "error")
        }
        var t = getConsulationData();
        if (!t.name) return i("لطفا نام را وارد نمایید"), !1;
        if (!t.email) return i("لطفا آدرس ایمیل را وارد نمایید"), !1;
        if (!validateEmail(t.email)) return i("آدرس ایمیل وارد شده معتبر نمی باشد"), !1;
        if (!t.tel) return i("لطفا شماره تماس خود را وارد نمایید"), !1;
        if (!t.title) return i("لطفا عنوان پروژه را وارد نمایید"), !1;
        $.ajax({
            url: "/Service/ValidateRequestConsulation",
            type: "POST",
            data: t,
            success: function(t) {
                console.log(t);
                t.HasError ? showNotif("خطا!", t.ErrorMessage, "error") : ($("#doSubmit").attr("action", "consulation"), n(), $("#captchaModal").modal())
            }
        })
    });
    $("#btnRefreshCaptcha").click(function() {
        return refreshCaptcha(), !1
    });
    $("#doSubmit").click(function() {
        function i() {
            showNotif("عملیات موفق", "درخواست شما با موفقیت ثبت گردید", "success");
            $("#captchaModal").modal("hide");
            $("#txtNewsletterEmail").val("");
            $("#txtCaptcha").val("")
        }
        var t = $(this).attr("action"),
            n;
        t == "newsletter" ? (n = getNewsletterData(), n.captcha = $("#txtCaptcha").val(), $.ajax({
            url: "/Service/SubscribeNewsletter",
            type: "POST",
            data: n,
            success: function(n) {
                refreshCaptcha();
                console.log(n);
                n.HasError ? n.ErrorCode == 100 ? i() : showNotif("خطا!", n.ErrorMessage, "error") : i()
            }
        })) : t == "consulation" && (n = getConsulationData(), n.captcha = $("#txtCaptcha").val(), $.ajax({
            url: "/Service/RequestConsulation",
            type: "POST",
            data: n,
            success: function(n) {
                refreshCaptcha();
                console.log(n);
                n.HasError ? showNotif("خطا!", n.ErrorMessage, "error") : (showNotif("عملیات موفق", "درخواست شما با موفقیت ثبت گردید", "success"), $("#captchaModal").modal("hide"), $("#txtName").val(""), $("#txtEmail").val(""), $("#txtTel").val(""), $("#txtTitle").val(""), $("#txtEstimatedTime").val(""), $("#txtBudget").val(""), $("#txtRequiredServices").val(""), $("#chbNewsLetter").attr("checked", !1), $("#txtCaptcha").val(""))
            }
        }))
    })
});
var jsArray = {};
$("#leftsidebar").length && checkURL();
$(document).on("click", '#leftsidebar a[target="_blank"]', function(n) {
    n.preventDefault();
    var t = $(n.currentTarget);
    window.open(t.attr("href"))
});
$(document).on("click", '#leftsidebar a[target="_top"]', function(n) {
    n.preventDefault();
    var t = $(n.currentTarget);
    window.location = t.attr("href")
});
$(document).on("click", '#leftsidebar a[href="#"]', function(n) {
    n.preventDefault()
});
$(window).on("hashchange", function() {
    checkURL()
});
String.prototype.replaceAll = function(n, t, i) {
    var f, r = this + "",
        u = -1;
    if (typeof n == "string")
        if (i)
            for (f = n.toLowerCase();
                (u = r.toLowerCase().indexOf(n, u >= 0 ? u + t.length : 0)) !== -1;) r = r.substring(0, u) + t + r.substring(u + n.length);
        else return this.split(n).join(t);
    return r
};
$("body").on("keypress", ".englishInput", function(n) {
    var t = n.which ? n.which : n.keyCode,
        i = !1;
    return t === 32 && (i = !0), 48 <= t && t <= 57 && (i = !0), 65 <= t && t <= 90 && (i = !0), 97 <= t && t <= 122 && (i = !0), t >= 33 && t <= 47 && (i = !0), t >= 91 && t <= 96 && (i = !0), t >= 123 && t <= 126 && (i = !0), (t === 61 || t === 63 || t === 64 || t === 58 || t === 59) && (i = !0), i || console.log(t), i
});
$("body").on("keypress", ".persianInput", function(n) {
    function i(n) {
        return /^[\u0600-\u06FF\s]+$/.test(n) ? !0 : !1
    }
    var t = n.which ? n.which : n.keyCode;
    return t === 32 ? !0 : i(n.key) === !0 ? !0 : (n.preventDefault(), !1)
});
$("body").on("keypress", ".numberInput", function(n) {
    var t = n.which ? n.which : n.keyCode;
    return t > 31 && (t < 48 || t > 57) && t !== 46 ? (console.log("invalid char!"), !1) : !0
});
$("body").on("keyup", ".numberInput", function() {
    var n = $(this),
        r = n.attr("data-checkvalue");
    if (r && r.toLowerCase() == "true") {
        var u = parseInt(n.attr("data-max")),
            f = parseInt(n.attr("data-min")),
            e = n.attr("data-float"),
            i = n.val(),
            t = null;
        if (e.toString().toLowerCase() == "false" ? (i.indexOf(".") > -1 && n.val(n.val().replaceAll(".", "")), t = parseInt(i)) : t = parseFloat(i), t > u) return n.val(u), !1;
        if (t < f) return n.val(f), !1
    }
});
$("input.podCurrencyField").on("keyup paste", function() {
    var n = $(this).val(),
        t = $(this).attr("maxlength");
    $(this).val(util.checkCurrencyField(n, t))
});
$("input.podCurrencyField").on("keypress", function(n) {
    var t = n.keyCode ? n.keyCode : n.which;
    (t < 48 || t > 57) && t != 8 && t != 46 && t != 13 && t != 38 && t != 40 && t != 39 && t != 37 && n.preventDefault()
});
$("body").on("keypress", ".submitSearchForm", function(n) {
    var i = n.which ? n.which : n.keyCode,
        t;
    if (i === 13) {
        if (t = $(this).attr("data-btn"), !t) return console.log("btn id failed!!"), !1;
        $(t).trigger("click")
    }
});
$("body").on("click", "a.backToServiceForm", function() {
    location.reload()
});
$("body").on("click", "a.closeModal", function() {
    var n = $(this).attr("data-modal");
    $(n).modal("hide")
});