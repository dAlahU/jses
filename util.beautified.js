String.prototype.replaceAll = function(search, replacement) {
    var target = this;
    return target.replace(new RegExp(search, 'g'), replacement);
};

String.prototype.replaceAt = function(index, replacement) {
    return this.substr(0, index) + replacement + this.substr(index + replacement.length);
}

if (typeof String.prototype.contains != 'function') {
    String.prototype.contains = function(str, startIndex) {
        return ''.indexOf.call(this, str, startIndex) !== -1;
    };
}



//source : http://eghtesadgardan.ir/fa/news/21342
var banksCode = [
    "010", /**/
    "011", /*بانک صنعت و معدن*/
    "012", /*بانک ملت*/
    "013", /*بانک رفاه*/
    "014", /*بانک مسکن*/
    "015", /*بانک سپه*/
    "016", /*بانک کشاورزی*/
    "017", /*بانک ملی ایران*/
    "018", /*بانک تجارت*/
    "019", /*بانک صادرات ایران*/
    "020", /*بانک توسعه صادرات*/
    "021", /*پست بانک ایران*/
    "022", /*بانک توسعه تعاون*/
    "051", /*موسسه اعتباري توسعه*/
    "052", /**/
    "053", /*بانک کارآفرین*/
    "054", /*بانک پارسیان*/
    "055", /*بانک اقتصاد نوین*/
    "056", /*بانک سامان*/
    "057", /*بانک پاسارگاد*/
    "058", /*بانک سرمایه*/
    "059", /*بانک سینا*/
    "060", /*قرض الحسنه مهر ايران*/
    "061", /*بانک شهر*/
    "062", /*بانک تات*/
    "063", /*بانک انصار*/
    "064", /*گردشگري*/
    "065", /*حكمت ايرانيان*/
    "066", /*بانک دی*/
    "069", /*ايران زمين*/
    "070", /*رسالت*/
    "073", /**/
    "075", /**/
    "078", /**/
    "080", /**/
    "095" /*ايران و ونزوئلا*/
];

var bankCardsList = {
    '599999': 'مرکزی',
    '636795': 'مرکزی',
    '186214': 'آینده',
    '636214': 'آينده',
    '502229': 'پاسارگاد',
    '639347': 'پاسارگاد',
    '502806': 'شهر',
    '504706': 'شهر',
    '502908': 'توسعه تعاون',
    '502938': 'دي',
    '504172': 'رسالت',
    '505801': 'کوثر',
    '505809': 'خاورمیانه',
    '585947': 'خاورمیانه',
    '507677': 'نور',
    '581874': 'ایران و ونزوئلا',
    '505416': 'گردشگري',
    '505785': 'ايران زمين',
    '589210': 'سپه',
    '604932': 'سپه',
    '589463': 'رفاه',
    '603769': 'صادرات',
    '603770': 'کشاورزي',
    '639217': 'کشاورزی',
    '603799': 'ملي',
    '606373': 'مهر ايران',
    '610433': 'ملت',
    '621986': 'سامان',
    '622106': 'پارسيان',
    '627353': 'تجارت',
    '585983': 'تجارت',
    '627381': 'انصار',
    '627412': 'اقتصادنوين',
    '627488': 'کار آفرين',
    '627648': 'توسعه صادرات',
    '627760': 'پست بانك',
    '627961': 'صنعت و معدن',
    '628023': 'مسکن',
    '628157': 'اعتباري توسعه',
    '636949': 'حكمت ايرانيان',
    '639346': 'سينا',
    '639599': 'قوامين',
    '639607': 'سرمايه',
    '606256': 'عسگریه',
    '936450': 'سروش',
    '983254': 'پرشين سوئيچ',
    '62802328': 'کارت خريد مفاسا',
    '62802329': 'کارت تسهيلات مفاسا',
    '581672000': 'شاپرک',
    '628023013': 'فناپ'
};

var localStorageUserGroup = "userGroup";
var localStorageAreaPanel = "areaPanel";
var tokenCookie = "token";
var userInfoCookie = "userInfo";
var selectedAreaCookie = "selectedArea";
var Activity = "activity";
var loginAddress = "/Auth/Login";

function util() {}
//--------------------------------------------------------------------------------------
util.convertTOEn = function(persianNumber) {

    if (persianNumber === null)
        return null;
    else {
        if (persianNumber === undefined)
            return undefined;
        else {
            if (persianNumber === "")
                return "";
            else {

                persianNumber = persianNumber.toString();

                return persianNumber.replace(/[\u06F0-\u06F9]+/g,
                    function(digit) {
                        var digits = [],
                            ENDigit = [];
                        for (var i = 0, len = digit.length; i < len; i++) {
                            digits.push(digit.charCodeAt(i));
                        }

                        for (var j = 0, leng = digits.length; j < leng; j++) {
                            ENDigit.push(String.fromCharCode(digits[j] - 1728));
                        }

                        return ENDigit.join('');
                    });
            }
        }
    }
};
//--------------------------------------------------------------------------------------
util.getImageSrc_fromHandler = function(data) {

    var result = "/Handlers/GetImageFromSession.ashx?imgId=" + data.GUID;

    if (data.x)
        result += "&x=" + data.x;

    if (data.y)
        result += "&y=" + data.y;

    if (data.w)
        result += "&w=" + data.w;

    if (data.h)
        result += "&h=" + data.h;

    return result;

}
//--------------------------------------------------------------------------------------
util.getImageSrc_withImageObject = function(imageServerAddress, data) {

    console.log(imageServerAddress, data);

    src = "?imageId=" + data.id;

    if (data.width)
        src = src + "&width=" + data.width;

    if (data.height)
        src = src + "&height=" + data.height;

    if (data.hashCode) {
        if (hashCode != "") {
            src = src + "&hashCode=" + hashCode;
        }
    }

    return imageServerAddress + src;
}
//--------------------------------------------------------------------------------------
util.showLoading_afterBtn = function(btnElem, id) {

    var id_text = "";
    if (id)
        id_text = "id='" + id + "'"

    btnElem.after("<div class='loadingAfterBtn' " + id_text + ">لطفا منتظر بمانید ...</div>");

}
//--------------------------------------------------------------------------------------
util.decodedString = function(encodedString) {

    var parser = new DOMParser;
    var dom = parser.parseFromString(
        '<!doctype html><body>' + encodedString, 'text/html');
    var decodedString = dom.body.textContent;
    return decodedString;
}
//--------------------------------------------------------------------------------------
util.setErrorState = function(msg) {
    showNotif("خطا!", msg, 'error');
}
//--------------------------------------------------------------------------------------
util.showModalError = function(msg, title) {

    swal({
        title: (title || "خطا"),
        text: msg,
        type: "error",
        confirmButtonColor: "#DD6B55",
        confirmButtonText: "متوجه شدم",
        closeOnConfirm: true,
        closeOnCancel: false,
        allowOutsideClick: false,
        html: true
    });
};
//--------------------------------------------------------------------------------------
util.SuccessMessage = function(msg) {
    showNotif("", msg, 'success');
}
//--------------------------------------------------------------------------------------
util.successMessageWithTimeout = function(message, timeOut, callBack) {
    showNotif("", message, 'success');
    window.setTimeout(function() {
        if (callBack) {
            callBack();
        }
    }, timeOut);
}
//--------------------------------------------------------------------------------------
util.showModalSuccess = function(msg, timer, cllback, title) {

    swal({
        title: (title || ""),
        text: msg,
        type: "success",
        closeOnConfirm: true,
        closeOnCancel: false,
        allowOutsideClick: false,
        html: true,
        timer: (timer || 2000),
        showConfirmButton: false
    });

    if (cllback) {
        window.setTimeout(function() {
            cllback();
        }, timer);
    }

}
//--------------------------------------------------------------------------------------
util.tokenizeRialCurrency = function(inputString) {

    inputString = inputString.toString();

    var result = "";
    var rial = inputString;

    if (inputString.contains(".")) {
        rial = rial.substring(0, rial.indexOf("."));
    }


    if (rial.toString().length > 3) {
        var customizeCurrency = "";
        var temp = rial.toString().replace(",", "");
        var len = temp.toString().length;
        var counter = 0;
        for (i = len; i > 0; i--) {
            counter += 1;
            if (counter == 3 && i != 1) {
                customizeCurrency += temp[i - 1] + ",";
                counter = 0;
            } else {
                customizeCurrency += temp[i - 1];
            }
        }
        result = util.ReverseString(customizeCurrency);
    } else {
        result = rial;
    }


    if (inputString.contains(".")) {
        var temp = inputString.substring(inputString.indexOf("."), inputString.length);
        if (temp.length > 3)
            temp = temp.substring(0, 4);
        result = result + temp;
    }

    return result;
}
//--------------------------------------------------------------------------------------
util.ReverseString = function(str) {
    return str.split("").reverse().join("");
}
//--------------------------------------------------------------------------------------
util.addLoading = function(elem, id) {

    var _id = "appendLoading"
    if (id)
        _id = id;

    elem.append('<div class="text-center" style="margin:50px;" id="' + _id + '">\
                    <div class="preloader pl-size-1">\
                        <div class="spinner-layer pl-blue">\
                            <div class="circle-clipper left">\
                                <div class="circle"></div>\
                            </div>\
                            <div class="circle-clipper right">\
                                <div class="circle"></div>\
                            </div>\
                        </div>\
                    </div>\
                </div>');

}
//--------------------------------------------------------------------------------------
util.goToByScroll = function(elm, number) {

    var newPosition = elm.offset().top;

    if (number)
        newPosition += number;

    $('html,body').animate({
        scrollTop: newPosition
    }, 'slow');

}
//--------------------------------------------------------------------------------------
util.getSpinnerStep = function(amount) {

    var _step = 1;

    if (amount >= 0 && amount <= 1000000)
        _step = 100000;
    else if (amount > 1000000 && amount <= 10000000)
        _step = 1000000;
    else if (amount > 10000000 && amount <= 100000000)
        _step = 10000000;
    else if (amount > 100000000 && amount <= 1000000000)
        _step = 100000000;
    else if (amount > 1000000000)
        _step = 1000000000;
    else
        _step = 100000;

    return _step;

}
//--------------------------------------------------------------------------------------
util.openModal = function(title, bodyContent, closeCallBack) {

    if ($("#panelMainModal").length <= 0) {
        $("body").append('<div class="modal fade" id="panelMainModal" tabindex="-1" role="dialog">\
                            <div class="modal-dialog modal-lg" role="document">\
                                <div class="modal-content">\
                                    <div class="modal-header">\
                                        <h4 class="modal-title m-b-10" id="panelMainModalLabel"></h4>\
                                    </div>\
                                    <div class="modal-body" id="panelMainModalBody">\
                                        \
                                    </div>\
                                    <div class="modal-footer">\
                                        <button type="button" class="btn btn-info waves-effect" data-dismiss="modal">بستن</button>\
                                    </div>\
                                </div>\
                            </div>\
                        </div>');
    }

    $("#panelMainModalLabel").html(title);
    $("#panelMainModalBody").html(bodyContent);

    $('#panelMainModal').modal("show");

    $('#panelMainModal').off('hidden.bs.modal');
    $('#panelMainModal').on('hidden.bs.modal',
        function() {
            closeCallBack && closeCallBack();
            $('#panelMainModal').remove();
        });

}
//--------------------------------------------------------------------------------------
util.ajaxCall = function(url, type, data, successCallBack, errorCallBack, isNotNeedToken) {

    if (data) {
        for (var key in data) {
            if (typeof data[key] == "number" || util.isNumber(data[key])) {
                data[key] = util.convertTOEn(data[key]);
            }
        }
    }
    var objToken = util.getTokenFromCookie();
    var token = JSON.stringify(objToken);
    var selectArea = JSON.stringify(util.getSelectedAreaFromCookie());
    if (objToken && util.isNeedCallRefreshToken(objToken)) {
        util.refereshToken(objToken, function() {
            token = JSON.stringify(objToken);
            util.ajaxCallFunction(url, type, data, token, selectArea, successCallBack, errorCallBack);
        });
    } else {
        util.ajaxCallFunction(url, type, data, token, selectArea, successCallBack, errorCallBack);
    }

}
//--------------------------------------------------------------------------------------
util.getCaptcha = function(callback, failureCallback) {
    var sendData = {};
    util.ajaxCall("/users/Service/GetCaptcha/",
        'POST',
        sendData,
        function(result) {
            if (callback) {
                callback(result);
            }
        },
        function(e) {
            if (failureCallback) {
                failureCallback(e);
            }
        });
}
//--------------------------------------------------------------------------------------
util.removeFiltering = function(contentId) {

    $("#" + contentId + " input").each(function() {
        $(this).val("");
    });

    $("#" + contentId + " select").each(function() {
        var _id = $(this).attr("id");
        $(this).selectpicker('val', $("#" + _id + " option:first").val());
    });

    $("#" + contentId + " :checkbox").each(function() {
        var _defaultVal = $(this).attr("data-defaultvalue");
        var _elem = $(this);
        if (_defaultVal != undefined && _defaultVal != "") {

            if (_defaultVal == "checked")
                _elem.prop("checked", true);
            else if (_defaultVal == "notChecked")
                _elem.prop("checked", false);

        }
    });

}
//--------------------------------------------------------------------------------------
util.replaceLineBreake = function(text) {
    text = text.replace(/\\n|\\r\\n|\\r/g, "<br />").replace(/(\r\n|\n|\r)/gm, "<br />");
    text = util.findLinkInText(text);
    return text;
}
//--------------------------------------------------------------------------------------
util.findLinkInText = function(text) {

    for (var i = 0; i < 20; i++) {

        if (text.indexOf("[{") > 0) {

            var firstIndex = text.indexOf("[{");
            var nextIndex = text.indexOf("}]", firstIndex);

            var tempText = text.substring(firstIndex, nextIndex + 2);
            var temptext2 = tempText.replace("[{", "").replace("}]", "");

            var arr = temptext2.split("||");
            var linkText = "<a href='" + arr[1] + "'>" + arr[0] + "</a>";

            text = text.replace(tempText, linkText);
        } else
            break;
    }

    return text;

}
//--------------------------------------------------------------------------------------
util.getParameterByName = function(name, url) {
    if (!url) {
        url = window.location.href;
    }
    name = name.replace(/[\[\]]/g, "\\$&");
    var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
        results = regex.exec(url);
    if (!results) {
        return null;
    }
    if (!results[2]) {
        return '';
    }
    return decodeURIComponent(results[2].replace(/\+/g, " "));
}
//--------------------------------------------------------------------------------------
util.getURLParam = function(key, target) {

    var values = [];
    if (!target) {
        target = location.href;
    }

    key = key.replace(/[\[]/, "\\\[").replace(/[\]]/, "\\\]");

    var pattern = key + '=([^&#]+)';
    var o_reg = new RegExp(pattern, 'ig');
    while (true) {
        var matches = o_reg.exec(target);
        if (matches && matches[1]) {
            values.push(matches[1]);
        } else {
            break;
        }
    }

    if (!values.length) {
        return null;
    } else {
        return values.length == 1 ? values[0] : values;
    }
}
//--------------------------------------------------------------------------------------
util.getQueryStringParameters = function(url) {

    var vars = [],
        hash;
    var q = url.split('?')[1];
    var counter = 0;
    if (q != undefined) {
        q = q.split('&');
        for (var i = 0; i < q.length; i++) {
            hash = q[i].split('=');
            //vars.push(hash[1]);
            vars[hash[0]] = hash[1];

            counter++;
        }
    }

    if (counter !== 0) {
        return vars;
    } else {
        return null;
    }

}
//--------------------------------------------------------------------------------------
util.getDefaultQueryString = function(url) {

    var arrayQuery = [];
    var q = url.split('?')[1];
    if (q != undefined) {
        q = q.split('&');
        for (var i = 0; i < q.length; i++) {
            var query = q[i].split('=')[0];
            if (!query.startsWith("uh_") && query != "ppn" && query != "pageSize")
                arrayQuery.push(q[i]);
        }
    }
    return arrayQuery;

}
util.getQueryStringStartWithuh = function(url) {

    var arrayQuery = [];
    var q = url.split('?')[1];
    if (q != undefined) {
        q = q.split('&');
        for (var i = 0; i < q.length; i++) {
            var query = q[i].split('=')[0];
            if (query.startsWith("uh_") || query.startsWith("ppn"))
                arrayQuery.push(q[i]);
        }
    }
    return arrayQuery;

}

util.getValueFromQueryString = function(paramName) {
    var currentQueryString = util.getQueryStringParameters(location.href);
    if (currentQueryString == null) {
        return null;
    } else {

        return currentQueryString["uh_" + paramName];
    }
}
//--------------------------------------------------------------------------------------
util.getUnique = function(inputArray) {
    var outputArray = [];

    for (var i = 0; i < inputArray.length; i++) {
        if ((jQuery.inArray(inputArray[i], outputArray)) == -1) {
            outputArray.push(inputArray[i]);
        }
    }

    return outputArray;
}
//=======================================================================================
util.isValidEmail = function(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
}
//--------------------------------------------------------------------------------------
util.isValidNationalCode = function(nationalCode) {

    if (nationalCode != "") {
        nationalCode = util.convertTOEn(nationalCode);
    }

    if (nationalCode.length == 10) {
        if (nationalCode == '1111111111' ||
            nationalCode == '2222222222' ||
            nationalCode == '3333333333' ||
            nationalCode == '4444444444' ||
            nationalCode == '5555555555' ||
            nationalCode == '6666666666' ||
            nationalCode == '7777777777' ||
            nationalCode == '8888888888' ||
            nationalCode == '9999999999') {
            return false;
        } else {
            c = parseInt(nationalCode.charAt(9));
            n = parseInt(nationalCode.charAt(0)) * 10 +
                parseInt(nationalCode.charAt(1)) * 9 +
                parseInt(nationalCode.charAt(2)) * 8 +
                parseInt(nationalCode.charAt(3)) * 7 +
                parseInt(nationalCode.charAt(4)) * 6 +
                parseInt(nationalCode.charAt(5)) * 5 +
                parseInt(nationalCode.charAt(6)) * 4 +
                parseInt(nationalCode.charAt(7)) * 3 +
                parseInt(nationalCode.charAt(8)) * 2;
            r = n - parseInt(n / 11) * 11;
            if ((r == 0 && r == c) || (r == 1 && c == 1) || (r > 1 && c == 11 - r)) {
                return true;
            } else {
                return false;
            }
        }
    } else {
        return false;
    }
}
//--------------------------------------------------------------------------------------
util.isNumber = function(n) {
    n = util.convertTOEn(n);
    return !isNaN(parseFloat(n)) && isFinite(n);
}
//--------------------------------------------------------------------------------------
util.isFloat = function(n) {
    n = util.convertTOEn(n);
    return Number(n) === n && n % 1 !== 0;
}
//--------------------------------------------------------------------------------------
util.isInit = function(n) {
    n = util.convertTOEn(n);
    return Number(n) === n && n % 1 === 0;
}
//--------------------------------------------------------------------------------------
util.isMobileNumber = function(mobile) {
    mobile = util.convertTOEn(mobile);
    if (mobile.trim() != "" && mobile.trim().length == 11 && mobile.startsWith("09")) {
        var reg = new RegExp(/^\d+$/);
        return reg.test(mobile);
    } else {
        return false;
    }
}
//--------------------------------------------------------------------------------------
util.isValidSheba = function(sheba) {
    sheba = util.convertTOEn(sheba);

    result = false;

    if (sheba.length == 26) {
        var patt = /^[a-zA-Z0-9]*$/g;
        if (patt.test(sheba)) {
            if (sheba.substring(0, 2).toLowerCase() == "ir") {
                if (util.isNumber(sheba.substring(2, 26))) {
                    var _bankCode = sheba.substring(4, 7);

                    if (banksCode.indexOf(_bankCode) != -1) {
                        result = true;
                    }

                }

            }

        }

    }

    return result;

}
//--------------------------------------------------------------------------------------
util.isValidShamsiDate = function(_date) {
    var d = new Date(_date);
    return (Object.prototype.toString.call(d) === "[object Date]" && !isNaN(d.getTime()));
}
//--------------------------------------------------------------------------------------
util.isValidUrl = function(userInput, getIp) {

    var res;

    if (!getIp) {
        //res = userInput.match(/(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g);
        res = userInput.match(/https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,4}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/);

    } else {
        res = userInput.match(/^https?\:\/\/[^\/\s]+(\/.*)?$/);
    }

    if (res == null) {
        return false;
    } else {
        return true;
    }

}
//--------------------------------------------------------------------------------------
util.isNumeric = function(sText) {
    var ValidChars = "0123456789.";
    var IsNumber = true;
    var Char;

    for (i = 0; i < sText.length && IsNumber == true; i++) {
        Char = sText.charAt(i);
        if (ValidChars.indexOf(Char) == -1) {
            IsNumber = false;
        }
    }
    return IsNumber;
}
//--------------------------------------------------------------------------------------
util.isLatinCharacters = function(text) {

    var english = /^[a-zA-Z0-9 ]+$/;
    if (!english.test(text)) {
        return false;
    }

    return true;
}
//--------------------------------------------------------------------------------------
util.isPersianCharacters = function(text) {

    var persian = /^[ آابپتثجچحخدذرزژسشصضطظعغفقکگلمنوهی]+$/;
    if (!persian.test(text)) {
        return false;
    }

    return true;
}
//--------------------------------------------------------------------------------------
util.isValidBankCard = function(cardNumber) {

    if (!cardNumber) {
        return false;
    }

    if (!/^\d+$/.test(cardNumber)) {
        return false;
    }

    if (cardNumber.length != 16) {
        return false;
    }

    if (util.getBankNameByCard(cardNumber) == "") {
        return false;
    }

    return true;
}
//=======================================================================================
util.preventLetter = function(e) {
    // Allow: backspace, delete, tab, escape, enter and .
    if ($.inArray(e.keyCode, [46, 8, 9, 27, 13, 110, 190]) !== -1 ||
        // Allow: Ctrl+A, Command+A
        (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||
        // Allow: home, end, left, right, down, up
        (e.keyCode >= 35 && e.keyCode <= 40)) {
        // let it happen, don't do anything
        return;
    }
    // Ensure that it is a number and stop the keypress
    if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
        e.preventDefault();
    }
}
//---------------------------------------------------------------------------------—
util.getShamsiDateTime_Timestamp = function(timeStamp) {

    var result = "";

    var date = new Date(timeStamp);
    var persianDate = JalaliDate.gregorianToJalali(date.getFullYear(), (parseInt(date.getMonth()) + 1), date.getDate());
    var resultDate = persianDate[0] + "/" + persianDate[1] + "/" + persianDate[2];

    var _hours = date.getHours().toString();
    var _time = date.getMinutes().toString();

    var resultTime = ((_hours.length == 1) ? "0" + _hours : _hours) + ":" + ((_time.length == 1) ? "0" + _time : _time);

    result = resultTime + " - " + resultDate;

    return result;
}
//---------------------------------------------------------------------------------—
util.getShamsiDate_Timestamp = function(timeStamp) {
    if (timeStamp == 0 || timeStamp == "0") {
        return "-";
    }
    var result = "";

    var date = new Date(timeStamp);
    var persianDate = JalaliDate.gregorianToJalali(date.getFullYear(), (parseInt(date.getMonth()) + 1), date.getDate());
    var resultDate = persianDate[0] + "/" + persianDate[1] + "/" + persianDate[2];

    return resultDate;
}
//---------------------------------------------------------------------------------—
util.getShamsiDate = function(timeStamp) {

    var date = new Date(timeStamp);

    var persianDate = JalaliDate.gregorianToJalali(date.getUTCFullYear(), (parseInt(date.getUTCMonth()) + 1), date.getUTCDate());

    return persianDate[0] + "/" + persianDate[1] + "/" + persianDate[2];
}
//---------------------------------------------------------------------------------—
util.getShamsiDate_FromMiladiDate = function(miladiDate, splitChar) {

    var date = miladiDate.split(splitChar);
    var persianDate = JalaliDate.gregorianToJalali(parseInt(date[0]), parseInt(date[1]), parseInt(date[2]));
    return persianDate[0] + "/" + persianDate[1] + "/" + persianDate[2];
}
//---------------------------------------------------------------------------------—
util.getShamsiDate_Array = function(timeStamp) {

    var date = new Date(timeStamp);
    var persianDate = JalaliDate.gregorianToJalali(date.getFullYear(), (parseInt(date.getMonth()) + 1), date.getDate());

    var result = [];
    result.push(persianDate[0]);


    if (persianDate[1].toString().length == 2)
        result.push(persianDate[1]);
    else
        result.push(("0" + persianDate[1]));


    if (persianDate[2].toString().length == 2)
        result.push(persianDate[2]);
    else
        result.push(("0" + persianDate[2]));


    return result;
}
//---------------------------------------------------------------------------------—
util.getMiladiDate = function(shamsiDate) {
    var myDate = shamsiDate.split("/");
    var gregorian = JalaliDate.jalaliToGregorian(myDate[0], myDate[1], myDate[2]);
    return gregorian;
}
//---------------------------------------------------------------------------------—
util.getTimeStampFromDat = function(year, month, day, hours, minutes) {
    var timeStamp = null;

    if (hours && minutes) {
        timeStamp = new Date(year, (parseInt(month) - 1), day, hours, minutes);
    } else {
        timeStamp = new Date(year, (parseInt(month) - 1), day);
    }

    return timeStamp.getTime();
}
//---------------------------------------------------------------------------------—
util.getTime_Timestamp = function(timeStamp) {

    //var date = new Date(timeStamp - 12600000);
    var date = new Date(timeStamp);
    //return date.getUTCHours() + ":" + date.getUTCMinutes();

    var result = "";
    //var hours = date.getHours();
    //var minutes = date.getMinutes();

    var hours = date.getUTCHours();
    var minutes = date.getUTCMinutes();

    if (hours.toString().length == 1)
        result += "0" + hours;
    else
        result += hours;


    if (minutes.toString().length == 1)
        result += ":0" + minutes;
    else
        result += ":" + minutes;


    return result;

}
//---------------------------------------------------------------------------------—
util.getTime_Timestamp_2 = function(timeStamp) {

    var result = "";
    var date = new Date(timeStamp);
    var hours = date.getHours();
    var minutes = date.getMinutes();

    if (hours.toString().length == 1)
        result += "0" + hours;
    else
        result += hours;


    if (minutes.toString().length == 1)
        result += ":0" + minutes;
    else
        result += ":" + minutes;


    return result;
}
//---------------------------------------------------------------------------------—
util.convert_ShamsiDateTime_To_Miladi_GMT = function(date, time) {

    var miladiDate = util.getMiladiDate(date);
    var timeArray = time.split(":");

    var date = new Date(miladiDate[0], miladiDate[1], miladiDate[2], timeArray[0], timeArray[1], 0, 0);
    var temp = new Date(date.valueOf() + date.getTimezoneOffset() * 60000);

    var result = "";
    var year = temp.getFullYear();
    var month = temp.getMonth();
    var day = temp.getDate();
    var hours = temp.getHours();
    var minutes = temp.getMinutes();

    result += year;

    if (month.toString().length == 1)
        result += "/0" + month;
    else
        result += "/" + month;


    if (day.toString().length == 1)
        result += "/0" + day;
    else
        result += "/" + day;


    if (hours.toString().length == 1)
        result += " 0" + hours;
    else
        result += " " + hours;


    if (minutes.toString().length == 1)
        result += ":0" + minutes;
    else
        result += ":" + minutes;


    return result;

}
//---------------------------------------------------------------------------------—
util.getCurrentShamsiDate = function() {

    var date = new Date();
    var persianDate = JalaliDate.gregorianToJalali(date.getFullYear(), (parseInt(date.getMonth()) + 1), date.getDate());
    if (persianDate[1] < 10) {
        persianDate[1] = "0" + persianDate[1];
    }
    if (persianDate[2] < 10) {
        persianDate[2] = "0" + persianDate[2];
    }
    return persianDate[0] + "/" + persianDate[1] + "/" + persianDate[2];

}
//---------------------------------------------------------------------------------—
util.convertShamsiDatepickerToMiladi = function(shamsi) {

    var indexOfSpace = shamsi.indexOf(" ");
    var dateLen = shamsi.length;
    var date = shamsi.substring(0, indexOfSpace);
    var time = shamsi.substring(indexOfSpace + 1, dateLen);
    var dateSplit = date.split("/");

    var miladiDateTemp = JalaliDate.jalaliToGregorian(dateSplit[0], dateSplit[1], dateSplit[2]);
    var miladiDate = miladiDateTemp[0];

    if (miladiDateTemp[1].toString().length == 1)
        miladiDate += "/0" + miladiDateTemp[1];
    else
        miladiDate += "/" + miladiDateTemp[1];


    if (miladiDateTemp[2].toString().length == 1)
        miladiDate += "/0" + miladiDateTemp[2];
    else
        miladiDate += "/" + miladiDateTemp[2];

    return miladiDate + " " + time;
}
//---------------------------------------------------------------------------------—
util.addDayToDate = function(date, newDay) {

    var miladi = util.getMiladiDate(date);
    var miladiObj = new Date(miladi[0], miladi[1], miladi[2], 0, 0, 0, 0);
    miladiObj.setDate(miladiObj.getDate() + newDay);
    var newShamsiDate = util.getShamsiDate_FromMiladiDate(miladiObj.getFullYear() + "/" + miladiObj.getMonth() + "/" + miladiObj.getDate(), "/");
    return newShamsiDate;

}
//---------------------------------------------------------------------------------—
util.getShamsiDateFromPersianDatepicker = function(obj) {

    var result = "";

    if (obj) {
        if (obj.model && obj.model.state && obj.model.state.view) {
            var temp = obj.model.state.selected;
            result = temp.year + "/" + temp.month + "/" + temp.date;
            //return (util.getShamsiDate_Timestamp(obj.unixDate));
        }
    }

    return result;
}
//=======================================================================================
util.keyControlOnTxtDate = function($elem, e) {

    var dateValue = $elem.datepicker("getDate", "+1d");

    if (!dateValue) {
        dateValue = new Date();
    }

    if (e.keyCode === 40) {
        dateValue.setDate(dateValue.getDate() - 1);
    }
    if (e.keyCode === 38) {
        dateValue.setDate(dateValue.getDate() + 1);
    }
    if (e.keyCode === 34) {
        dateValue.setDate(dateValue.getDate() - 30);
    }
    if (e.keyCode === 33) {
        dateValue.setDate(dateValue.getDate() + 30);
    }
    if (e.keyCode === 32) {
        $elem.datepicker("setDate", new Date());
    }

    $elem.datepicker("setDate", dateValue);
}
//---------------------------------------------------------------------------------—
util.loadjscssfile = function(filename, filetype) {
    if (filetype == "js") { //if filename is a external JavaScript file
        var fileref = document.createElement('script')
        fileref.setAttribute("type", "text/javascript")
        fileref.setAttribute("src", filename)
    } else if (filetype == "css") { //if filename is an external CSS file
        var fileref = document.createElement("link")
        fileref.setAttribute("rel", "stylesheet")
        fileref.setAttribute("type", "text/css")
        fileref.setAttribute("href", filename)
    }
    if (typeof fileref != "undefined")
        document.getElementsByTagName("head")[0].appendChild(fileref)
}
//---------------------------------------------------------------------------------—
util.getBankNameByCard = function(card) {

    var key;
    for (key in bankCardsList) {
        if (card.substr(0, key.length) == key) {
            return bankCardsList[key];
        }
    }
    return "";
}
//---------------------------------------------------------------------------------—
util.splitString = function(str, num, splitChar) {

    var result = null;

    if (str.length > 3) {

        var customizeString = "";
        var counter = 0;

        for (var i = str.length; i > 0; i--) {
            counter += 1;

            if (counter == num && i != 1) {
                customizeString += str[i - 1] + splitChar;
                counter = 0;
            } else {
                customizeString += str[i - 1];
            }
        }

        result = util.ReverseString(customizeString);
    } else {
        result = str;
    }

    return result;

}
//----------------------------------------------------------------------------------
util.maskText = function(str, startIndex, endIndex, replaceChar) {
    for (var i = 0; i < str.length; i++) {
        if (i >= startIndex && i <= endIndex) {
            str = str.replaceAt(i, replaceChar);
        }
    }

    return str;
}
//----------------------------------------------------------------------------------
util.checkCurrencyField = function(currencyVal, maxLen) {

    currencyVal = currencyVal.replaceAll(",", "");

    var temp = util.tokenizeRialCurrency(currencyVal);
    if (temp.length > maxLen) {
        var temp2 = temp.substring(0, maxLen).replaceAll(",", "");
        return util.tokenizeRialCurrency(temp2);
    }
    return util.tokenizeRialCurrency(currencyVal);
}
//=======================================================================================
util.createSettlementLogs = function(data, rowId) {

    var res = "";
    var secondTable = true;
    if (data.description && data.description != "") {
        res += "<h5>توضیحات :</h5>\
                <div style='margin:30px 0;'>" + data.description + "</div>";
    }

    if (data && data.SettlementLogSrvs && data.SettlementLogSrvs.length > 0) {
        res = "<h5>تاریخچه عملیات بانکی :</h5>\
               <table class='table table-bordered m-t-20'>\
                    <thead>\
                        <tr>\
                            <th style='width:5%;'>#</th>\
                            <th style='width:15%;'>تاریخ</th>\
                            <th style='width:20%;'>تغییر وضعیت</th>\
                            <th style='width:60%;'>پیغام</th>\
                        </tr>\
                    </thead>\
                    <tbody>";

        for (var i = 0; i < data.SettlementLogSrvs.length; i++) {

            var successText = "موفقیت آمیز";
            var message = "-";
            if (!data.SettlementLogSrvs[i].success) {
                successText = "ناموفق";
            }

            if (data.SettlementLogSrvs[i].message) {
                //console.log(data.SettlementLogSrvs[i].message);
                var metaData = data.SettlementLogSrvs[i].message;
                try {
                    var finalMeta = JSON.parse(metaData.replace(/&quot;/g, "\""));
                    message = "<pre style='direction: ltr;'>" + JSON.stringify(finalMeta, undefined, 4) + "</pre>";
                } catch (e) {
                    message = metaData;
                }
            }

            res += "<tr>\
                        <td>" + (i + 1) + "</td>\
                        <td>" + util.getShamsiDateTime_Timestamp(data.SettlementLogSrvs[i].date) + "</td>\
                        <td>" + successText + "</td>\
                        <td>" + message + "</td>\
                    </tr>";
        }

        res += "</tbody></table>";
    } else {
        res += "<div class='alert not-show-in-print alert-warning-notFound m-t-20'>تاریخچه ای ثبت نشده است</div>";
        secondTable = false;
    }



    var name = "-";
    if (data.firstName) {
        name = data.firstName;
    }

    if (data.lastName) {
        name += " " + data.lastName;
    }

    var uniqueId = "-";
    if (data.uniqueId) {
        uniqueId = data.uniqueId;
    }

    var sendToBankDate = "-";
    if (data.sendToBankDate) {
        sendToBankDate = util.getShamsiDateTime_Timestamp(data.sendToBankDate);
    }

    var description = "-";
    if (data.description) {
        description = data.description;
    }

    var status = "-";
    if (data.Status) {
        status = util.getSettlementStatusText(data.Status)
    }

    var requestDate = "-";
    if (data.RequestDate) {
        requestDate = util.getShamsiDateTime_Timestamp(data.RequestDate);
    }
    var settleDate = "-";
    if (data.SettleDate) {
        settleDate = util.getShamsiDateTime_Timestamp(data.SettleDate);
    }
    var amount = "-";
    if (data.Amount) {
        amount = data.Amount;
    }
    var toolCode = "-"
    if (data.ToolCode && data.ToolCode != "") {
        if (data.ToolId && data.ToolCode == "SETTLEMENT_TOOL_PAYA" || data.ToolCode == "SETTLEMENT_TOOL_SATNA") {
            toolCode = "IR-" + data.ToolId;
        } else if (data.ToolCode == "SETTLEMENT_TOOL_CARD") {
            if (data.ToolId && data.ToolId.indexOf("*") <= -1 && data.ToolId.length === 16) {
                toolCode = "<span style='float: left;direction: ltr;position: absolute;padding-right: 7px;'>" + util.maskText(data.ToolId, 4, 11, "*") + "</span>";
            } else {
                toolCode = "-";
            }
        }
    }


    var referenceId = "-";
    if (data.referenceId) {
        referenceId = data.referenceId;
    }

    var wallet = "-"
    if (data.wallet) {
        if (data.wallet == "PODLAND_WALLET") {
            wallet = "کیف پول پاد";
        } else if (data.wallet == "JIRING_WALLET") {
            wallet = "کیف پول جیرینگ";
        }
    } else {
        if (data.guildSrv && data.guildSrv.name) {
            wallet = "صنف " + data.guildSrv.name;
        }
    }
    var detailText = "<div class='row header-print'  style='display:none;'>\
                          <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail' src='/images/pod-logo.png'/></div>\
                          <div  class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                 <h5>گزارش تراکنش تسویه</h5>\
                          </div>\
                          <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail left-logo-print' src='/images/pasargad.png'/></div>\
                    </div>";
    if (secondTable == true) {
        detailText += "   <div class='m-t-40'>\
                               <h5 class='col-lg-6 col-md-6 col-sm-6 m-b-20'>  جزئیات تسویه</h5>\
                               <span class='col-lg-6 col-md-6 col-sm-6 text-left'><a href='javascript:;' class='printInfo' data-rowid=" + rowId + "><i class='material-icons' title='چاپ'>print</i></a></span>\
                          </div>";
    } else {
        detailText += " <div class='m-t-40 not-show-in-print'>\
                               <h5 class='col-lg-6 col-md-6 col-sm-6 m-b-20'>  جزئیات تسویه</h5>\
                               <span class='col-lg-6 col-md-6 col-sm-6 text-left'><a href='javascript:;' class='printInfo' data-rowid=" + rowId + "><i class='material-icons' title='چاپ'>print</i></a></span>\
                          </div>";
    }

    detailText += "<table class='table table-bordered pagination_detail_table m-t-20 m-b-40'>\
                                <tr>\
                                    <td style='width:50%;'><b>نام حساب واریزی</b> : " + name + "</td>\
                                    <td><b>شناسه یکتا</b> : " + uniqueId + "</td>\
                                </tr>\
                                <tr>\
                                   <td><b>تاریخ ارسال به بانک</b> : " + sendToBankDate + "</td>\
                                  <td><b>توضیحات</b> : " + description + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>شناسه تسویه</b> : " + data.ID + "</td>\
                                    <td><b>وضعیت</b> : " + status + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>تاریخ درخواست</b> : " + requestDate + "</td>\
                                    <td><b>تاریخ تسویه</b> : " + settleDate + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>مبلغ</b> : " + util.tokenizeRialCurrency(amount) + " ريال</td>\
                                    <td><b>شبا/کارت</b> : " + toolCode + "</td>\
                                </tr>\
                                <tr>\
                                   <td><b>شماره ارجاع</b> : " + referenceId + "</td>\
                                   <td><b>حساب مبدا</b> : " + wallet + "</td>\
                                </tr>\
                          </table>";

    res = detailText + res;
    return res;
}
//----------------------------------------------------------------------------------
util.createInvoiceDetail = function(data) {

    if (data) {
        if (data.invoiceItemSrvs && data.invoiceItemSrvs.length > 0) {

            var _res = "";

            var _billNumber = "ندارد";
            if (data.billNumber) {
                _billNumber = data.billNumber;
            }

            var _paymentBillNumber = "-";
            if (data.paymentBillNumber) {
                _paymentBillNumber = data.paymentBillNumber;
            }

            var _userName = "";
            if (data.userSrv) {
                if (data.userSrv.name) {
                    _userName += data.userSrv.name;
                }
                if (data.userSrv.id) {
                    _userName += " - " + data.userSrv.id;
                }
            }

            var _userAddress = "";
            if (data.addressSrv) {
                if (data.addressSrv.simpleAddress) {
                    _userAddress += data.addressSrv.simpleAddress;
                }
                if (data.addressSrv.postalcode) {
                    _userAddress += " - " + data.addressSrv.postalcode;
                }
            }

            var _desc = "-";
            if (data.description != null && data.description != "null") {
                _desc = data.description;
            }

            _res += "<table class='table table-bordered table-striped m-t-20'>\
                                                <tr>\
                                                    <td class='text-right'>شماره قبض :</td>\
                                                    <td colspan='5'>" + _billNumber + "</td>\
                                                </tr>\
                                                <tr>\
                                                    <td class='text-right'>شماره پرداخت :</td>\
                                                    <td colspan='5'>" + _paymentBillNumber + "</td>\
                                                </tr>\
                                                <tr>\
                                                    <td colspan='6'>\
                                                        <div>خریدار : </div>\
                                                        <div class='m-t-10'><i class='material-icons md-18'>person</i> نام : " + _userName + "</div>\
                                                        <div class='m-t-10'><i class='material-icons md-18'>person_pin_circle</i> آدرس : " + _userAddress + "</div>\
                                                    </td>\
                                                </tr>";


            _res += "<tr>\
                                            <td style='width:10%;'>#</td>\
                                            <td style='width:50%;'>شرح</td>\
                                            <td style='width:10%;'>فی - ريال</td>\
                                            <td style='width:10%;'>تعداد</td>\
                                            <td style='width:10%;'>تخفیف - ريال</td>\
                                            <td style='width:10%;'>جمع - ريال</td>\
                                        </tr>";


            for (var i = 0; i < data.invoiceItemSrvs.length; i++) {

                var rowTotal = parseFloat(data.invoiceItemSrvs[i].quantity * data.invoiceItemSrvs[i].amount);

                var voucherAmountPerItem = 0;
                if (data.invoiceItemSrvs[i].voucherUsageSrvs && data.invoiceItemSrvs[i].voucherUsageSrvs.length > 0) {
                    for (var j = 0; j < data.invoiceItemSrvs[i].voucherUsageSrvs.length; j++) {
                        voucherAmountPerItem += data.invoiceItemSrvs[i].voucherUsageSrvs[j].usedAmount;
                    }
                }

                rowTotal = rowTotal - voucherAmountPerItem;

                _res += "<tr>\
                                                <td>" + (i + 1) + "</td>\
                                                <td>" + data.invoiceItemSrvs[i].description + "</td>\
                                                <td>" + util.tokenizeRialCurrency(data.invoiceItemSrvs[i].amount) + "</td>\
                                                <td>" + util.tokenizeRialCurrency(data.invoiceItemSrvs[i].quantity) + "</td>\
                                                <td>" + util.tokenizeRialCurrency(voucherAmountPerItem) + "</td>\
                                                <td>" + util.tokenizeRialCurrency(rowTotal) + "</td>\
                                            </tr>";
            }

            _res += "<tr><td colspan='5' class='text-left'>مالیات - ريال</td><td>" + util.tokenizeRialCurrency(data.vat) + "</td></tr>";
            _res += "<tr><td colspan='5' class='text-left'>جمع کل - ريال</td><td>" + util.tokenizeRialCurrency((data.payableAmount)) + "</td></tr>";
            _res += "<tr><td>توضیحات</td><td colspan='5'>" + _desc + "</td></tr>";
            _res += "</table>";

            return _res;

        }
    }

    return "-";

}
//=======================================================================================
util.showBackdrop = function() {
    $(".backDrop").show();
    $(".backDropContent").removeClass('hidden')
}
//----------------------------------------------------------------------------------
util.hideBackdrop = function() {
    $(".backDrop").hide();
    $(".backDropContent").addClass('hidden');
}
//=======================================================================================
util.getServiceResultContent = function(data, successMessage, btnText) {

    var result = "";

    if (successMessage) {
        result = "<div class='alert pod-alert-success text-center m-b-30 m-t-20'>\
                    <i class='material-icons' style='font-size: 20px;position: relative;top: 5px;'>done</i>\
                    " + successMessage + "\
                  </div>";
    }

    var finalBtnText = "بازگشت";
    if (btnText && btnText != "") {
        finalBtnText = btnText;
    }

    result = result + data + "<div class='text-left m-t-20'>\
                                <a href='javascript:;' class='btn btn-primary btn-lg backToServiceForm'>" + finalBtnText + "</a>\
                              </div>";

    return result;
}
//----------------------------------------------------------------------------------
util.getBlockTypeText = function(type) {

    if (type == "BLOCKINFO_TYPE_FOR_COMPLETE_CUSTOMER_ACCOUNT") {
        return "مسدودی کامل";
    } else if (type == "BLOCKINFO_TYPE_FOR_PARTIAL_CUSTOMER_ACCOUNT") {
        return "مسدودی مبلغی";
    } else if (type == "BLOCKINFO_TYPE_FOR_WITHDRAW_CUSTOMER_ACCOUNT") {
        return "مسدودی برداشت";
    }
    return "-";

}
//=======================================================================================
util.copyToClipboard = function(text, showMessage, successMessage, context) {

    var textArea = document.createElement("textarea");
    textArea.value = text;

    if (context) {
        context.parentNode.insertBefore(textArea, context);
    } else {
        document.body.appendChild(textArea);
    }

    textArea.select();

    try {
        document.execCommand('copy');
    } catch (err) {
        console.log('Oops, unable to copy', err);
    }

    if (context) {
        context.parentNode.removeChild(textArea, context);
    } else {
        document.body.removeChild(textArea);
    }


    if (showMessage) {
        if (successMessage) {
            util.SuccessMessage(successMessage);
        } else {
            util.SuccessMessage("کپی انجام شد");
        }
    }
}
//=======================================================================================
util.getBlockCauseText = function(cause) {

    switch (cause) {
        case "BLOCKINFOLETTER_CAUSE_REQUEST_OWNER_DEPOSIT":
            return "تقاضای صاحب سپرده";
        case "BLOCKINFOLETTER_CAUSE_BRANCH_OFFICIAL_ORDER":
            return "دستور مسئولین شعبه/ دستور ستاد";
        case "BLOCKINFOLETTER_CAUSE_JUDICIARY_ORDER":
            return "دستور مقام قضایی";
        case "BLOCKINFOLETTER_CAUSE_CRIMINAL_ORDER":
            return "دستور مقام کیفری";
        case "BLOCKINFOLETTER_CAUSE_PROTECTION_ORDER":
            return "دستور حفاظت";
        case "BLOCKINFOLETTER_CAUSE_BUDGET_ADMINISTRATION":
            return "دستور اداره کل بودجه";
        case "BLOCKINFOLETTER_CAUSE_BAD_CUSTOMER_ACCOUNT":
            return "بد حسابی مشتری";
        case "BLOCKINFOLETTER_CAUSE_MALVERSATION":
            return "خیانت در امانت";
        case "BLOCKINFOLETTER_CAUSE_FRAUD":
            return "کلاهبرداری";
        case "BLOCKINFOLETTER_CAUSE_STOLEN":
            return "مسروقه";
        case "BLOCKINFOLETTER_CAUSE_MISSING":
            return "مفقودی";
        case "BLOCKINFOLETTER_CAUSE_FAKE":
            return "جعل";
        case "BLOCKINFOLETTER_CAUSE_REQUEST_FOR_ELECTRONIC_CHEQUE":
            return "درخواست صدور چک الکترونیک";
        case "BLOCKINFOLETTER_CAUSE_OTHER":
            return "سایر";
        case "BLOCKINFOLETTER_CAUSE_PAYMENT_OF_ELECTRONIC_CHEQUE":
            return "پرداخت وجه چک الکترونیک";
        case "BLOCKINFOLETTER_CAUSE_BLACKLIST_EXCLUSION":
            return "محرومیت لیست سیاه";
        case "BLOCKINFOLETTER_CAUSE_BLOCKAGE_DUE_TO_ARTICLE_14_OF_THE_CHEQUE_LAW":
            return "انسداد به موجب ماده 14 قانون چک";
        case "BLOCKINFOLETTER_CAUSE_BLOCKAGE_DUE_TO_ARTICLE_21_OF_THE_CHEQUE_LAW":
            return "انسداد به موجب ماده 21 قانون چک";
        case "BLOCKINFOLETTER_CAUSE_FIX_MORTGAGE_ASSURANCE":
            return "رفع ترهین وثیقه";
        case "BLOCKINFOLETTER_CAUSE_MORTGAGE_ASSURANCE":
            return "ترهین وثیقه";
        default:
            return "-";
    }

}
//----------------------------------------------------------------------------------
util.getInstallmentStatusText = function(status) {

    var statusText = "-";
    switch (status) {
        case "INSTALLMENT_STATUS_CREATED":
            statusText = "ایجاد شده";
            break;
        case "INSTALLMENT_STATUS_CANCELED":
            statusText = "کنسل شده";
            break;
        case "INSTALLMENT_STATUS_DONE":
            statusText = "پرداخت شده";
            break;
        case "INSTALLMENT_STATUS_WAITING_FOR_BANK_SETTLEMENT":
            statusText = "در انتظار تسویه در بانک";
            break;
        case "INSTALLMENT_STATUS_PRE_SETTLED":
            statusText = "تسویه زودتر از موعد شده";
            break;
        case "INSTALLMENT_STATUS_DELETED":
            statusText = "حذف شده";
            break;
        case "INSTALLMENT_STATUS_DEFERRED":
            statusText = "پرداخت معوق";
            break;
        case "INSTALLMENT_STATUS_PROCESSING_PAYMENT":
            statusText = "در حال پردازش پرداخت";
            break;
        case "INSTALLMENT_STATUS_REVOKED":
            statusText = "لغو شده";
            break;
        case "INSTALLMENT_STATUS_INCOMPLETE_PAYMENT":
            statusText = "پرداخت ناقص";
            break;
    }
    return statusText;
}
//=======================================================================================
util.getFinalNationalcode = function(nationalCode, nationalCodeVerified) {

    var result = "-";

    if (nationalCodeVerified && nationalCodeVerified != "") {
        result = "<span class='col-green'>" + nationalCodeVerified + "</span>";
    } else if (nationalCode && nationalCode != "") {
        result = "<span class='col-red'>" + nationalCode + "</span>";
    }

    return result;

}
//----------------------------------------------------------------------------------
util.getFinalCellphone = function(cellphone, cellphoneUnverified) {

    var result = "-";

    if (cellphone && cellphone != "") {
        result = "<span class='col-green'>" + cellphone + "</span>";
    } else if (cellphoneUnverified && cellphoneUnverified != "") {
        result = "<span class='col-red'>" + cellphoneUnverified + "</span>";
    }

    return result;

}
//----------------------------------------------------------------------------------
util.getFinalEmail = function(email, emailUnverified) {

    var result = "-";

    if (email && email != "") {
        result = "<span class='col-green'>" + email + "</span>";
    } else if (emailUnverified && emailUnverified != "") {
        result = "<span class='col-red'>" + emailUnverified + "</span>";
    }

    return result;

}
//----------------------------------------------------------------------------------
util.getTransactionTypText = function(status) {

    var statusText = "-";
    switch (status) {
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_INCREASE_CREDIT_SYSTEM":
            statusText = "افزایش موجودی توسط سیستم";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_DECREASE_CREDIT_SYSTEM":
            statusText = "کاهش موجودی توسط سیستم";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_DEPOSIT_TO_DEPOSIT":
            statusText = "انتقال وجه سپرده به سپرده";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_BATCH_PAYA":
            statusText = "تراکنش پایای گروهی";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_SHAPARAK":
            statusText = "تراکنش واریزی شاپرک";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_DEPOSIT_BILL":
            statusText = "تراکنش واریزی با شناسه واریز";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_UNDEFINED":
            statusText = "تراکنش نامشخص";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_SETTLEMENT":
            statusText = "تراکنش تسویه";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_SETTLEMENT_REVERSE":
            statusText = "برگشت تراکنش تسویه";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_COMMISSION":
            statusText = "تراکنش کارمزد";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_COMMISSION_REVERSE":
            statusText = "برگشت تراکنش کارمزد";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_CARD_TO_CARD":
            statusText = "تراکنش کارت به کارت";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_CARD_TO_CARD_REVERSE":
            statusText = "برگشت تراکنش کارت به کارت";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_DIRECT_WITHDRAW":
            statusText = "تراکنش تسویه خودکار";
            break;
        case "DEPOSIT_INVOICE_INFO_TRX_TYPE_DIRECT_DEBIT":
            statusText = "برداشت مستقیم از حساب بانکی";
            break;
    }

    return statusText;
}
//----------------------------------------------------------------------------------
util.getReportStatusText = function(status) {

    var reportStatus = "-"
    switch (status) {
        case "DEPOSIT_INVOICE_INFO_STATUS_NONE_MATCH":
            reportStatus = "عدم تطابق";
            break;
        case "DEPOSIT_INVOICE_INFO_STATUS_DUPLICATE_MATCH":
            reportStatus = "تطابق تکراری";
            break;
        case "DEPOSIT_INVOICE_INFO_STATUS_MATCH":
            reportStatus = "مطابقت داده شده";
            break;
        case "DEPOSIT_INVOICE_INFO_STATUS_MATCH_BY_ERROR":
            reportStatus = "تطابق تراکنش همراه با خطا";
            break;
        case "DEPOSIT_INVOICE_INFO_STATUS_MATCH_WITH_REVERSE":
            reportStatus = "رفع مغایرت با برگشت تراکنش";
            break
        case "DEPOSIT_INVOICE_INFO_STATUS_AMOUNT_NOT_EQUAL":
            reportStatus = "عدم تطابق مبلغ تراکنش صورتحساب با تراکنش پاد";
            break;

    }
    return reportStatus;
}
//----------------------------------------------------------------------------------
util.getSettlementStatusText = function(status, byStyle) {
    var settlementStatus = '-';
    switch (status) {
        case "SETTLEMENT_REQUESTED":
            settlementStatus = "درخواست داده شده";
            break;
        case "SETTLEMENT_SENT":
            settlementStatus = "ارسال شده برای تسویه";
            break;
        case "SETTLEMENT_CANCELED":
            if (byStyle && byStyle == true) {
                settlementStatus = "<span style='color:red;'>انصراف داده شده از طرف کاربر</span>";
            } else {
                settlementStatus = "انصراف داده شده از طرف کاربر";
            }
            break;
        case "SETTLEMENT_DONE":
            if (byStyle && byStyle == true) {
                settlementStatus = "<b style='color:green;'>تسویه شده</b>";
            } else {
                settlementStatus = "تسویه شده";
            }
            break;
        case "SETTLEMENT_REJECTED":
            if (byStyle && byStyle == true) {
                settlementStatus = "<span style='color:red'>ردشده</span>";
            } else {
                settlementStatus = "ردشده";
            }
            break;
        case "SETTLEMENT_WAIT_FOR_SENDING":
            settlementStatus = "در انتظار ارسال";
            break;
        case "SETTLEMENT_EXCEPTION_IN_SENDING":
            settlementStatus = "خطا در عملیات بین بانکی";
            break;
        case "SETTLEMENT_WAITING_CARDTOCARD_POOL":
            settlementStatus = "در صف کارت به کارت";
            break;
        case "SETTLEMENT_CONFIRMING":
            settlementStatus = "درحال تایید";
            break;
        case "SETTLEMENT_CASH_WITHDRAWAL":
            settlementStatus = "برداشت نقدی";
            break;
        case "SETTLEMENT_WAITING_FOR_AUTO_CONFIRM":
            settlementStatus = "در انتظار تایید خودکار تسویه";
            break;
        case "SETTLEMENT_SENDING_TO_BANK":
            settlementStatus = "در حال ارسال گروهی به بانک";
            break;
        case "SETTLEMENT_SATNA_PENDING_FOR_SEND":
            settlementStatus = "در صف ساتنا";
            break;
        case "SETTLEMENT_LACK_OF_TOOL_RECOGNITION":
            settlementStatus = "عدم تشخیص مقصد تسویه";
            break;
    }
    return settlementStatus;
}
//----------------------------------------------------------------------------------
util.limitedStringChar = function(stringChar, limiter, optionalChar) {

    if (stringChar && stringChar.length > limiter) {

        return stringChar.substring(0, limiter) + (optionalChar ? optionalChar : "");

    } else {
        return stringChar;
    }
}
//----------------------------------------------------------------------------------
util.DateTimeFromJsonToShamsi = function(date) {
    if (data) {
        var re = /-?\d+/;
        var m = re.exec(date);
        return util.getShamsiDateTime_Timestamp(parseInt(m[0]));
    } else {
        return "-";
    }

}
//----------------------------------------------------------------------------------
util.limitedCurrencyByMax = function(element, callBackMax) {

    if (element) {
        var maxAllowed = element.attr("max");
        var previousVal = element.val().replaceAll(",", "");
        if (!previousVal) {
            previousVal = 0;
        }

        if (parseInt(maxAllowed) < parseInt(previousVal)) {
            if (callBackMax) {
                callBackMax(maxAllowed);
            }
        }

    }

}
//----------------------------------------------------------------------------------
util.getBankBranchInfoByBranchCode = function(branchCode, callback) {
    var selectedBranch;
    var branch = [{
        "Id": "1",
        "BranchCode": "1001",
        "BranchName": "سجاد مشهد",
        "Phone": "7677712-4"
    }, {
        "Id": "2",
        "BranchCode": "1002",
        "BranchName": "خيابان احمدآباد مشهد",
        "Phone": "38446239-42"
    }, {
        "Id": "3",
        "BranchCode": "1003",
        "BranchName": "خسروي مشهد",
        "Phone": "0513-2239101-3"
    }, {
        "Id": "4",
        "BranchCode": "1004",
        "BranchName": "آزادشهر مشهد",
        "Phone": "0513-6066002-3"
    }, {
        "Id": "5",
        "BranchCode": "1005",
        "BranchName": "خيابان فلسطين مشهد",
        "Phone": "5137600640"
    }, {
        "Id": "6",
        "BranchCode": "1006",
        "BranchName": "ميدان هاشميه مشهد",
        "Phone": "38840811-051"
    }, {
        "Id": "7",
        "BranchCode": "1007",
        "BranchName": "بلوار قرني مشهد",
        "Phone": "051-7122480"
    }, {
        "Id": "8",
        "BranchCode": "1008",
        "BranchName": "بلوار مصلي مشهد",
        "Phone": "051-33690382"
    }, {
        "Id": "9",
        "BranchCode": "1009",
        "BranchName": "کوه سنگي مشهد",
        "Phone": "0511-8494514"
    }, {
        "Id": "10",
        "BranchCode": "1010",
        "BranchName": "خيابان دانشگاه مشهد",
        "Phone": "0511-8468802-3"
    }, {
        "Id": "11",
        "BranchCode": "1011",
        "BranchName": "خيابان شيرازي مشهد",
        "Phone": "051-32281340-4"
    }, {
        "Id": "12",
        "BranchCode": "1012",
        "BranchName": "ميدان جانباز مشهد",
        "Phone": "051-37057004-10"
    }, {
        "Id": "13",
        "BranchCode": "1013",
        "BranchName": "نيشابور",
        "Phone": "051-43215470-3"
    }, {
        "Id": "14",
        "BranchCode": "1014",
        "BranchName": "سبزوار",
        "Phone": "051-44226777"
    }, {
        "Id": "15",
        "BranchCode": "1101",
        "BranchName": "بجنورد",
        "Phone": "058-32247381-4"
    }, {
        "Id": "16",
        "BranchCode": "1201",
        "BranchName": "بيرجند",
        "Phone": "0561-32214522-4"
    }, {
        "Id": "17",
        "BranchCode": "1301",
        "BranchName": "سعادت آباد اصفهان",
        "Phone": "031-36629343-7"
    }, {
        "Id": "18",
        "BranchCode": "1302",
        "BranchName": "اصفهان",
        "Phone": "031-32209052-4"
    }, {
        "Id": "19",
        "BranchCode": "1303",
        "BranchName": "توحيد اصفهان",
        "Phone": "0311-6280028"
    }, {
        "Id": "20",
        "BranchCode": "1304",
        "BranchName": "کاشان",
        "Phone": "031-55469521-6"
    }, {
        "Id": "21",
        "BranchCode": "1305",
        "BranchName": "حكيم نظامي اصفهان",
        "Phone": "031-36289203"
    }, {
        "Id": "22",
        "BranchCode": "1306",
        "BranchName": "بزرگمهر اصفهان",
        "Phone": "031-32657074"
    }, {
        "Id": "23",
        "BranchCode": "1307",
        "BranchName": "شمس آبادي اصفهان",
        "Phone": "031-32233141-2"
    }, {
        "Id": "24",
        "BranchCode": "1308",
        "BranchName": "شهرضا",
        "Phone": "031-53244802-5"
    }, {
        "Id": "25",
        "BranchCode": "1309",
        "BranchName": "مير اصفهان",
        "Phone": "0311-6621484"
    }, {
        "Id": "26",
        "BranchCode": "1310",
        "BranchName": "شاهين شهر",
        "Phone": "0314-5279721-4"
    }, {
        "Id": "27",
        "BranchCode": "1311",
        "BranchName": "احمدآباد اصفهان",
        "Phone": "0311-2255017-18"
    }, {
        "Id": "28",
        "BranchCode": "1312",
        "BranchName": "نجف آباد",
        "Phone": "031-42644041-5"
    }, {
        "Id": "29",
        "BranchCode": "1401",
        "BranchName": "شيراز",
        "Phone": "071-36268148-42"
    }, {
        "Id": "30",
        "BranchCode": "1402",
        "BranchName": "شهر جديد لار",
        "Phone": "071-52247001-2"
    }, {
        "Id": "31",
        "BranchCode": "1403",
        "BranchName": "کريم خان زند شيراز",
        "Phone": "071-32349191-5"
    }, {
        "Id": "32",
        "BranchCode": "1404",
        "BranchName": "معالي آباد شيراز",
        "Phone": "071-36361826-31"
    }, {
        "Id": "33",
        "BranchCode": "1405",
        "BranchName": "جهرم",
        "Phone": "071-52230741-5"
    }, {
        "Id": "34",
        "BranchCode": "1406",
        "BranchName": "پاسداران شيراز",
        "Phone": "071-38436111-14"
    }, {
        "Id": "35",
        "BranchCode": "1407",
        "BranchName": "قصرالدشت شيراز",
        "Phone": "071-32340507"
    }, {
        "Id": "36",
        "BranchCode": "1408",
        "BranchName": "مدرس لار",
        "Phone": "071-52345062-4"
    }, {
        "Id": "37",
        "BranchCode": "1409",
        "BranchName": "خيابان عفيف‌آباد",
        "Phone": "071-36280901-4"
    }, {
        "Id": "38",
        "BranchCode": "1410",
        "BranchName": "مجتمع خليج فارس شيراز",
        "Phone": "071-36665071-81"
    }, {
        "Id": "39",
        "BranchCode": "1411",
        "BranchName": "کازرون",
        "Phone": "071-42210186-8"
    }, {
        "Id": "40",
        "BranchCode": "1501",
        "BranchName": "خيابان گلسار رشت",
        "Phone": "013-32114435-37"
    }, {
        "Id": "41",
        "BranchCode": "1502",
        "BranchName": "رشت",
        "Phone": "013-33224647"
    }, {
        "Id": "42",
        "BranchCode": "1503",
        "BranchName": "لاهيجان",
        "Phone": "0141-3234091-98"
    }, {
        "Id": "43",
        "BranchCode": "1504",
        "BranchName": "استاد مطهري رشت",
        "Phone": "0131-33261355-7"
    }, {
        "Id": "44",
        "BranchCode": "1505",
        "BranchName": "بندر انزلي",
        "Phone": "013-44532601-3"
    }, {
        "Id": "45",
        "BranchCode": "1506",
        "BranchName": "لنگرود",
        "Phone": "013-42525526"
    }, {
        "Id": "46",
        "BranchCode": "1601",
        "BranchName": "ولي عصر تبريز",
        "Phone": "041-3333631-2"
    }, {
        "Id": "47",
        "BranchCode": "1602",
        "BranchName": "تبريز",
        "Phone": "041-33377572-4"
    }, {
        "Id": "48",
        "BranchCode": "1603",
        "BranchName": "ميدان ساعت تبريز",
        "Phone": "041-5571481-4"
    }, {
        "Id": "49",
        "BranchCode": "1604",
        "BranchName": "مراغه",
        "Phone": "041-37255590-3"
    }, {
        "Id": "50",
        "BranchCode": "1605",
        "BranchName": "رشديه تبريز",
        "Phone": "041-36670901-6"
    }, {
        "Id": "51",
        "BranchCode": "1606",
        "BranchName": "استاد شهريار تبريز",
        "Phone": "041-33330132"
    }, {
        "Id": "52",
        "BranchCode": "1607",
        "BranchName": "مسجد كبود تبريز",
        "Phone": "041-35549743-6"
    }, {
        "Id": "53",
        "BranchCode": "1608",
        "BranchName": "شريعتي تبريز",
        "Phone": "041-5574385"
    }, {
        "Id": "54",
        "BranchCode": "1609",
        "BranchName": "هفده شهريور تبريز",
        "Phone": "041-5535776"
    }, {
        "Id": "55",
        "BranchCode": "1610",
        "BranchName": "شمس تبريز",
        "Phone": "041-32353840"
    }, {
        "Id": "56",
        "BranchCode": "1611",
        "BranchName": "مرند",
        "Phone": "041-42261307-9"
    }, {
        "Id": "57",
        "BranchCode": "1701",
        "BranchName": "ساري",
        "Phone": "011-33300650-3"
    }, {
        "Id": "58",
        "BranchCode": "1702",
        "BranchName": "خيابان امام خميني آمل",
        "Phone": "0121-2273840-50-60"
    }, {
        "Id": "59",
        "BranchCode": "1703",
        "BranchName": "بابل",
        "Phone": "011-32200702-6"
    }, {
        "Id": "60",
        "BranchCode": "1704",
        "BranchName": "تنکابن",
        "Phone": "011-54228921-5"
    }, {
        "Id": "61",
        "BranchCode": "1705",
        "BranchName": "چالوس",
        "Phone": "011-52218931-5"
    }, {
        "Id": "62",
        "BranchCode": "1706",
        "BranchName": "سلمانشهر",
        "Phone": "011-54631391"
    }, {
        "Id": "63",
        "BranchCode": "1707",
        "BranchName": "خيابان جمهوري تنکابن",
        "Phone": "011-54224650"
    }, {
        "Id": "64",
        "BranchCode": "1708",
        "BranchName": "نور",
        "Phone": "011-44511531-4"
    }, {
        "Id": "65",
        "BranchCode": "1709",
        "BranchName": "17 شهريورآمل",
        "Phone": "011-44254278-44254276"
    }, {
        "Id": "66",
        "BranchCode": "1710",
        "BranchName": "امير مازندراني",
        "Phone": "011-33366291"
    }, {
        "Id": "67",
        "BranchCode": "1711",
        "BranchName": "قائم‌شهر",
        "Phone": "011-42215400"
    }, {
        "Id": "68",
        "BranchCode": "1801",
        "BranchName": "بندرعباس",
        "Phone": "076-32235344-45"
    }, {
        "Id": "69",
        "BranchCode": "1802",
        "BranchName": "گلشهر بندرعباس",
        "Phone": "076-33617023-24"
    }, {
        "Id": "70",
        "BranchCode": "1901",
        "BranchName": "اروميه",
        "Phone": "044-32252511-14"
    }, {
        "Id": "71",
        "BranchCode": "1902",
        "BranchName": "خوي",
        "Phone": "044-36457941-4"
    }, {
        "Id": "72",
        "BranchCode": "2001",
        "BranchName": "کرمان",
        "Phone": "034-32232563-4"
    }, {
        "Id": "73",
        "BranchCode": "2002",
        "BranchName": "رفسنجان",
        "Phone": "034-34268002-4"
    }, {
        "Id": "74",
        "BranchCode": "2003",
        "BranchName": "بلوار جمهوري کرمان",
        "Phone": "034-32437011-12"
    }, {
        "Id": "75",
        "BranchCode": "2004",
        "BranchName": "سيرجان",
        "Phone": "034-42231146-8"
    }, {
        "Id": "76",
        "BranchCode": "201",
        "BranchName": "مرکزي",
        "Phone": "82891491-4"
    }, {
        "Id": "77",
        "BranchCode": "202",
        "BranchName": "بلوار خوردين",
        "Phone": "88573856-8"
    }, {
        "Id": "78",
        "BranchCode": "203",
        "BranchName": "ميدان سعادت آباد",
        "Phone": "22141642-4"
    }, {
        "Id": "79",
        "BranchCode": "204",
        "BranchName": "شيراز شمالي",
        "Phone": "88600975-9"
    }, {
        "Id": "80",
        "BranchCode": "205",
        "BranchName": "خيابان آفريقا",
        "Phone": "22050388"
    }, {
        "Id": "81",
        "BranchCode": "206",
        "BranchName": "خيابان زرتشت",
        "Phone": "88982823-4-6"
    }, {
        "Id": "82",
        "BranchCode": "207",
        "BranchName": "ميدان هفت تير",
        "Phone": "88327421-3"
    }, {
        "Id": "83",
        "BranchCode": "208",
        "BranchName": "الهيه",
        "Phone": "22017628"
    }, {
        "Id": "84",
        "BranchCode": "209",
        "BranchName": "خيابان الوند",
        "Phone": "88882324"
    }, {
        "Id": "85",
        "BranchCode": "210",
        "BranchName": "قلهک",
        "Phone": "22647222-4"
    }, {
        "Id": "86",
        "BranchCode": "2101",
        "BranchName": "زاهدان",
        "Phone": "054-33214852-4"
    }, {
        "Id": "87",
        "BranchCode": "211",
        "BranchName": "ملاصدرا",
        "Phone": "88610684-7"
    }, {
        "Id": "88",
        "BranchCode": "212",
        "BranchName": "ميدان مادر",
        "Phone": "22229460"
    }, {
        "Id": "89",
        "BranchCode": "213",
        "BranchName": "کلاهدوز",
        "Phone": "22761862-5"
    }, {
        "Id": "90",
        "BranchCode": "214",
        "BranchName": "احتشاميه",
        "Phone": "22761800-2"
    }, {
        "Id": "91",
        "BranchCode": "215",
        "BranchName": "کوي نصر",
        "Phone": "88241058-9"
    }, {
        "Id": "92",
        "BranchCode": "216",
        "BranchName": "تجريش",
        "Phone": "22747701"
    }, {
        "Id": "93",
        "BranchCode": "217",
        "BranchName": "ولي عصر",
        "Phone": "88918066-8"
    }, {
        "Id": "94",
        "BranchCode": "218",
        "BranchName": "تهرانپارس",
        "Phone": "77297774-6"
    }, {
        "Id": "95",
        "BranchCode": "219",
        "BranchName": "مطهري",
        "Phone": "88327610-11"
    }, {
        "Id": "96",
        "BranchCode": "220",
        "BranchName": "ميدان وليعصر",
        "Phone": "88941512-4"
    }, {
        "Id": "97",
        "BranchCode": "2201",
        "BranchName": "قزوين",
        "Phone": "028-33366181-4"
    }, {
        "Id": "98",
        "BranchCode": "2202",
        "BranchName": "شهيد بابائي قزوين",
        "Phone": "028-33362192-96"
    }, {
        "Id": "99",
        "BranchCode": "221",
        "BranchName": "سليمان خاطر",
        "Phone": "88348756-88318271-88317109"
    }, {
        "Id": "100",
        "BranchCode": "222",
        "BranchName": "نياوران",
        "Phone": "22834015-16"
    }, {
        "Id": "101",
        "BranchCode": "223",
        "BranchName": "بلوار کشاورز",
        "Phone": "88947203-7"
    }, {
        "Id": "102",
        "BranchCode": "224",
        "BranchName": "اقدسيه",
        "Phone": "22815848"
    }, {
        "Id": "103",
        "BranchCode": "225",
        "BranchName": "خيابان فاطمي",
        "Phone": "88966181-9"
    }, {
        "Id": "104",
        "BranchCode": "226",
        "BranchName": "کارگر شمالي",
        "Phone": "66594040-2"
    }, {
        "Id": "105",
        "BranchCode": "227",
        "BranchName": "خيابان آزادي",
        "Phone": "66066102-4"
    }, {
        "Id": "106",
        "BranchCode": "228",
        "BranchName": "سيدجمال الدين اسدآبادي",
        "Phone": "88104229-30"
    }, {
        "Id": "107",
        "BranchCode": "229",
        "BranchName": "خيابان طالقاني",
        "Phone": "88920558-65"
    }, {
        "Id": "108",
        "BranchCode": "230",
        "BranchName": "خيابان شهيد بهشتي",
        "Phone": "88508971-88754365"
    }, {
        "Id": "109",
        "BranchCode": "2301",
        "BranchName": "زنجان",
        "Phone": "024-33335933-4"
    }, {
        "Id": "110",
        "BranchCode": "231",
        "BranchName": "ميدان پونک",
        "Phone": "44498326-8"
    }, {
        "Id": "111",
        "BranchCode": "232",
        "BranchName": "ستارخان",
        "Phone": "66902489"
    }, {
        "Id": "112",
        "BranchCode": "233",
        "BranchName": "ميدان ونک",
        "Phone": "88875892-8"
    }, {
        "Id": "113",
        "BranchCode": "234",
        "BranchName": "شهرک اکباتان",
        "Phone": "44672778-82"
    }, {
        "Id": "114",
        "BranchCode": "235",
        "BranchName": "فرشته",
        "Phone": "22059060"
    }, {
        "Id": "115",
        "BranchCode": "236",
        "BranchName": "ميدان فردوسي",
        "Phone": "66340428-32"
    }, {
        "Id": "116",
        "BranchCode": "237",
        "BranchName": "خيابان رشيد",
        "Phone": "77296141"
    }, {
        "Id": "117",
        "BranchCode": "238",
        "BranchName": "پل رومي",
        "Phone": "22685641-4"
    }, {
        "Id": "118",
        "BranchCode": "239",
        "BranchName": "سرو",
        "Phone": "22098411-509"
    }, {
        "Id": "119",
        "BranchCode": "240",
        "BranchName": "ولنجك",
        "Phone": "22424501-8"
    }, {
        "Id": "120",
        "BranchCode": "2401",
        "BranchName": "سنندج",
        "Phone": "087-33237518-33234788"
    }, {
        "Id": "121",
        "BranchCode": "241",
        "BranchName": "شهرک راه آهن",
        "Phone": "44702133"
    }, {
        "Id": "122",
        "BranchCode": "242",
        "BranchName": "تهرانسر",
        "Phone": "44520909-13"
    }, {
        "Id": "123",
        "BranchCode": "243",
        "BranchName": "خيابان آيت اله کاشاني",
        "Phone": "44147101-5"
    }, {
        "Id": "124",
        "BranchCode": "244",
        "BranchName": "سه راه امين حضور",
        "Phone": "33134831-2"
    }, {
        "Id": "125",
        "BranchCode": "245",
        "BranchName": "خيابان هنگام",
        "Phone": "77192357-61"
    }, {
        "Id": "126",
        "BranchCode": "246",
        "BranchName": "بازار مبل",
        "Phone": "66699991"
    }, {
        "Id": "127",
        "BranchCode": "247",
        "BranchName": "خيابان کريمخان زند",
        "Phone": "88934174-8"
    }, {
        "Id": "128",
        "BranchCode": "248",
        "BranchName": "بلوار مرزداران",
        "Phone": "44268791-5"
    }, {
        "Id": "129",
        "BranchCode": "249",
        "BranchName": "درخشان",
        "Phone": "88367953-4"
    }, {
        "Id": "130",
        "BranchCode": "250",
        "BranchName": "سپهر",
        "Phone": "88371941-4"
    }, {
        "Id": "131",
        "BranchCode": "2501",
        "BranchName": "ايلام",
        "Phone": "084-33368773-9"
    }, {
        "Id": "132",
        "BranchCode": "251",
        "BranchName": "رودکي",
        "Phone": "66371619-21"
    }, {
        "Id": "133",
        "BranchCode": "252",
        "BranchName": "بازار",
        "Phone": "33112593"
    }, {
        "Id": "134",
        "BranchCode": "253",
        "BranchName": "پيروزي",
        "Phone": "77160221-4"
    }, {
        "Id": "135",
        "BranchCode": "254",
        "BranchName": "صادقيه",
        "Phone": "44251810-44251839"
    }, {
        "Id": "136",
        "BranchCode": "255",
        "BranchName": "افسريه",
        "Phone": "33841218"
    }, {
        "Id": "137",
        "BranchCode": "256",
        "BranchName": "حافظ",
        "Phone": "66752340-5"
    }, {
        "Id": "138",
        "BranchCode": "257",
        "BranchName": "ميدان آزادي",
        "Phone": "66028419"
    }, {
        "Id": "139",
        "BranchCode": "258",
        "BranchName": "ميدان نبوت",
        "Phone": "77941188"
    }, {
        "Id": "140",
        "BranchCode": "259",
        "BranchName": "نواب",
        "Phone": "55435426-33"
    }, {
        "Id": "141",
        "BranchCode": "260",
        "BranchName": "چيذر",
        "Phone": "22695025"
    }, {
        "Id": "142",
        "BranchCode": "2601",
        "BranchName": "همدان",
        "Phone": "0811-8279056-7"
    }, {
        "Id": "143",
        "BranchCode": "2602",
        "BranchName": "مهديه همدان",
        "Phone": "081-38278501"
    }, {
        "Id": "144",
        "BranchCode": "261",
        "BranchName": "شمس آباد",
        "Phone": "22333551-5"
    }, {
        "Id": "145",
        "BranchCode": "262",
        "BranchName": "نيروهوايي",
        "Phone": "77160921-4"
    }, {
        "Id": "146",
        "BranchCode": "263",
        "BranchName": "شهيدباهنر",
        "Phone": "22829682-7"
    }, {
        "Id": "147",
        "BranchCode": "264",
        "BranchName": "فلکه اول تهرانپارس",
        "Phone": "77737039"
    }, {
        "Id": "148",
        "BranchCode": "265",
        "BranchName": "هفده شهريور",
        "Phone": "33510141-7"
    }, {
        "Id": "149",
        "BranchCode": "266",
        "BranchName": "شهيد بهشتي غربي",
        "Phone": "88559624-88712116-"
    }, {
        "Id": "150",
        "BranchCode": "267",
        "BranchName": "شهرک حکيميه",
        "Phone": "77316691\/5"
    }, {
        "Id": "151",
        "BranchCode": "268",
        "BranchName": "گاندي",
        "Phone": "88208991-6"
    }, {
        "Id": "152",
        "BranchCode": "269",
        "BranchName": "بلوارفردوس",
        "Phone": "44071355"
    }, {
        "Id": "153",
        "BranchCode": "270",
        "BranchName": "جمهوري",
        "Phone": "66955299"
    }, {
        "Id": "154",
        "BranchCode": "2701",
        "BranchName": "کرمانشاه",
        "Phone": "083-38258004-8"
    }, {
        "Id": "155",
        "BranchCode": "271",
        "BranchName": "سعدي",
        "Phone": "33995314-8"
    }, {
        "Id": "156",
        "BranchCode": "272",
        "BranchName": "سيدخندان",
        "Phone": "22852540\/42"
    }, {
        "Id": "157",
        "BranchCode": "273",
        "BranchName": "فرجام",
        "Phone": "9-77199337"
    }, {
        "Id": "158",
        "BranchCode": "274",
        "BranchName": "قيطريه",
        "Phone": "9-22675557"
    }, {
        "Id": "159",
        "BranchCode": "275",
        "BranchName": "خيابان دماوند",
        "Phone": "77290516\/8"
    }, {
        "Id": "160",
        "BranchCode": "276",
        "BranchName": "علامه طباطبائي",
        "Phone": "9-88692225"
    }, {
        "Id": "161",
        "BranchCode": "277",
        "BranchName": "فتح",
        "Phone": "66390050-54"
    }, {
        "Id": "162",
        "BranchCode": "278",
        "BranchName": "زعفرانيه",
        "Phone": "22173980-1"
    }, {
        "Id": "163",
        "BranchCode": "279",
        "BranchName": "ارمغان",
        "Phone": "22056316-9"
    }, {
        "Id": "164",
        "BranchCode": "280",
        "BranchName": "ميدان سلماس",
        "Phone": "32-88335529"
    }, {
        "Id": "165",
        "BranchCode": "2801",
        "BranchName": "ياسوج",
        "Phone": "074-33232156-58"
    }, {
        "Id": "166",
        "BranchCode": "281",
        "BranchName": "شهرري",
        "Phone": "55970956-63"
    }, {
        "Id": "167",
        "BranchCode": "282",
        "BranchName": "ميدان هروي",
        "Phone": "22965036\/7"
    }, {
        "Id": "168",
        "BranchCode": "283",
        "BranchName": "شهرک اميد",
        "Phone": "77062161"
    }, {
        "Id": "169",
        "BranchCode": "284",
        "BranchName": "پاسداران",
        "Phone": "22547642"
    }, {
        "Id": "170",
        "BranchCode": "285",
        "BranchName": "امين الملک",
        "Phone": "55140558-59"
    }, {
        "Id": "171",
        "BranchCode": "286",
        "BranchName": "مهتاب",
        "Phone": "22-66976218"
    }, {
        "Id": "172",
        "BranchCode": "287",
        "BranchName": "اميريه",
        "Phone": "55481022-23-25"
    }, {
        "Id": "173",
        "BranchCode": "288",
        "BranchName": "اسلامشهر",
        "Phone": "56373103-6"
    }, {
        "Id": "174",
        "BranchCode": "289",
        "BranchName": "خيابان دکتر مصدق",
        "Phone": "93-22924190"
    }, {
        "Id": "175",
        "BranchCode": "290",
        "BranchName": "جهان کودک",
        "Phone": "88792676-8"
    }, {
        "Id": "176",
        "BranchCode": "2901",
        "BranchName": "بوشهر",
        "Phone": "077-33342906-11"
    }, {
        "Id": "177",
        "BranchCode": "291",
        "BranchName": "نازي آباد (زهرا دهقاني)",
        "Phone": "55332312"
    }, {
        "Id": "178",
        "BranchCode": "292",
        "BranchName": "بلوار ابوذر",
        "Phone": "9-33654006"
    }, {
        "Id": "179",
        "BranchCode": "293",
        "BranchName": "مقدس اردبيلي",
        "Phone": "22173426-28"
    }, {
        "Id": "180",
        "BranchCode": "294",
        "BranchName": "دهکده المپيک",
        "Phone": "44728431"
    }, {
        "Id": "181",
        "BranchCode": "295",
        "BranchName": "خيابان هاشمي",
        "Phone": "66849561-3"
    }, {
        "Id": "182",
        "BranchCode": "296",
        "BranchName": "باغ صبا",
        "Phone": "77625289"
    }, {
        "Id": "183",
        "BranchCode": "297",
        "BranchName": "اشرفي اصفهاني",
        "Phone": "44009468-72"
    }, {
        "Id": "184",
        "BranchCode": "298",
        "BranchName": "کاوه",
        "Phone": "66941447"
    }, {
        "Id": "185",
        "BranchCode": "299",
        "BranchName": "احمد قصير",
        "Phone": "88557470-2"
    }, {
        "Id": "186",
        "BranchCode": "3001",
        "BranchName": "يزد",
        "Phone": "035-36282941-47"
    }, {
        "Id": "187",
        "BranchCode": "3002",
        "BranchName": "ستاره يزد",
        "Phone": "035-36277202-9"
    }, {
        "Id": "188",
        "BranchCode": "301",
        "BranchName": "نور تهران",
        "Phone": "88227303-6"
    }, {
        "Id": "189",
        "BranchCode": "302",
        "BranchName": "شهيد مدني",
        "Phone": "65-77181662"
    }, {
        "Id": "190",
        "BranchCode": "303",
        "BranchName": "ميدان جمهوري",
        "Phone": "66908941-4"
    }, {
        "Id": "191",
        "BranchCode": "304",
        "BranchName": "البرز",
        "Phone": "22700204"
    }, {
        "Id": "192",
        "BranchCode": "305",
        "BranchName": "سهروردي شمالي",
        "Phone": "88534791-5"
    }, {
        "Id": "193",
        "BranchCode": "306",
        "BranchName": "بلوار فرح زادي",
        "Phone": "22098051-7"
    }, {
        "Id": "194",
        "BranchCode": "307",
        "BranchName": "ميرزاي شيرازي",
        "Phone": "88900603"
    }, {
        "Id": "195",
        "BranchCode": "308",
        "BranchName": "شهران",
        "Phone": "44331698"
    }, {
        "Id": "196",
        "BranchCode": "309",
        "BranchName": "بهارستان",
        "Phone": "33998601-8"
    }, {
        "Id": "197",
        "BranchCode": "310",
        "BranchName": "بوستان",
        "Phone": "22769619-23"
    }, {
        "Id": "198",
        "BranchCode": "3100",
        "BranchName": "منطقه جنوب غرب کشور",
        "Phone": "0611-2924051-3"
    }, {
        "Id": "199",
        "BranchCode": "3101",
        "BranchName": "اهواز",
        "Phone": "061-33379053-57"
    }, {
        "Id": "200",
        "BranchCode": "3102",
        "BranchName": "دزفول",
        "Phone": "061-42272155 - 42272153"
    }, {
        "Id": "201",
        "BranchCode": "3103",
        "BranchName": "آبادان",
        "Phone": "061-53243340-42"
    }, {
        "Id": "202",
        "BranchCode": "3104",
        "BranchName": "زيتون کارمندي",
        "Phone": "061-34456745-6"
    }, {
        "Id": "203",
        "BranchCode": "3105",
        "BranchName": "ماهشهر",
        "Phone": "061-52345400-402"
    }, {
        "Id": "204",
        "BranchCode": "3106",
        "BranchName": "طالقاني اهواز",
        "Phone": "061-32232205-9"
    }, {
        "Id": "205",
        "BranchCode": "3107",
        "BranchName": "امانيه اهواز",
        "Phone": "061-33333309-33364423"
    }, {
        "Id": "206",
        "BranchCode": "3108",
        "BranchName": "بهبهان",
        "Phone": "061-52734312-15"
    }, {
        "Id": "207",
        "BranchCode": "3109",
        "BranchName": "شوشتر",
        "Phone": "061-36214177-8"
    }, {
        "Id": "208",
        "BranchCode": "311",
        "BranchName": "مجتمع کورش",
        "Phone": "44971209-10"
    }, {
        "Id": "209",
        "BranchCode": "3110",
        "BranchName": "گلستان اهواز",
        "Phone": "061-33754123-6"
    }, {
        "Id": "210",
        "BranchCode": "3111",
        "BranchName": "انقلاب اهواز",
        "Phone": "061-33792240،50،60"
    }, {
        "Id": "211",
        "BranchCode": "3112",
        "BranchName": "کوي ملت اهواز",
        "Phone": "34464116-7"
    }, {
        "Id": "212",
        "BranchCode": "312",
        "BranchName": "شهيد ستاري",
        "Phone": "62-44459359"
    }, {
        "Id": "213",
        "BranchCode": "313",
        "BranchName": "بلوار شهران",
        "Phone": "44335081-6"
    }, {
        "Id": "214",
        "BranchCode": "314",
        "BranchName": "فلکه سوم تهران پارس",
        "Phone": "77072539"
    }, {
        "Id": "215",
        "BranchCode": "315",
        "BranchName": "ميدان فرهنگ",
        "Phone": "8-22365105"
    }, {
        "Id": "216",
        "BranchCode": "316",
        "BranchName": "هلال احمر",
        "Phone": "55659000-4"
    }, {
        "Id": "217",
        "BranchCode": "317",
        "BranchName": "شهيد عراقي",
        "Phone": "22313589-93"
    }, {
        "Id": "218",
        "BranchCode": "318",
        "BranchName": "خشايار",
        "Phone": "44874104-8"
    }, {
        "Id": "219",
        "BranchCode": "319",
        "BranchName": "شاهين شمالي",
        "Phone": "44274713-14"
    }, {
        "Id": "220",
        "BranchCode": "320",
        "BranchName": "خيابان خرمشهر",
        "Phone": "88534426-7"
    }, {
        "Id": "221",
        "BranchCode": "3201",
        "BranchName": "قم",
        "Phone": "025-32908658-9"
    }, {
        "Id": "222",
        "BranchCode": "3202",
        "BranchName": "جهاد قم",
        "Phone": "025-37717600-3"
    }, {
        "Id": "223",
        "BranchCode": "321",
        "BranchName": "شهيد نامجو",
        "Phone": "77562110-77562010"
    }, {
        "Id": "224",
        "BranchCode": "322",
        "BranchName": "سايپا",
        "Phone": "44181832-4"
    }, {
        "Id": "225",
        "BranchCode": "323",
        "BranchName": "امام حسن",
        "Phone": "44465887"
    }, {
        "Id": "226",
        "BranchCode": "324",
        "BranchName": "شهيد آيت",
        "Phone": "77958015-7"
    }, {
        "Id": "227",
        "BranchCode": "325",
        "BranchName": "بلوار دريا",
        "Phone": "88385081-6"
    }, {
        "Id": "228",
        "BranchCode": "326",
        "BranchName": "قائم مقام فراهاني",
        "Phone": "88104571-4"
    }, {
        "Id": "229",
        "BranchCode": "327",
        "BranchName": "ميدان کلانتري",
        "Phone": "88211245-8-9"
    }, {
        "Id": "230",
        "BranchCode": "328",
        "BranchName": "كامرانيه",
        "Phone": "26131833-7"
    }, {
        "Id": "231",
        "BranchCode": "329",
        "BranchName": "يوسف آباد",
        "Phone": "88609014-18"
    }, {
        "Id": "232",
        "BranchCode": "330",
        "BranchName": "ياسر",
        "Phone": "021-22821523-5"
    }, {
        "Id": "233",
        "BranchCode": "3301",
        "BranchName": "اراک",
        "Phone": "086-32214661-2"
    }, {
        "Id": "234",
        "BranchCode": "3302",
        "BranchName": "ساوه",
        "Phone": "086-42219886-7"
    }, {
        "Id": "235",
        "BranchCode": "3303",
        "BranchName": "ميدان شهداي اراک",
        "Phone": "086-32214663"
    }, {
        "Id": "236",
        "BranchCode": "331",
        "BranchName": "باغ فردوس",
        "Phone": "22723081-4"
    }, {
        "Id": "237",
        "BranchCode": "332",
        "BranchName": "کوي دانشگاه",
        "Phone": "88336701-5"
    }, {
        "Id": "238",
        "BranchCode": "333",
        "BranchName": "ميدان هدايت",
        "Phone": "22598996-7"
    }, {
        "Id": "239",
        "BranchCode": "334",
        "BranchName": "توانير",
        "Phone": "88777553-88776166"
    }, {
        "Id": "240",
        "BranchCode": "335",
        "BranchName": "مجيديه",
        "Phone": "88461734"
    }, {
        "Id": "241",
        "BranchCode": "336",
        "BranchName": "ايثار",
        "Phone": "22118256"
    }, {
        "Id": "242",
        "BranchCode": "337",
        "BranchName": "خواجه عبداله انصاري",
        "Phone": "021-22880861-4"
    }, {
        "Id": "243",
        "BranchCode": "338",
        "BranchName": "برج همت",
        "Phone": "021-44616530-6"
    }, {
        "Id": "244",
        "BranchCode": "339",
        "BranchName": "سه راه ضرابخانه",
        "Phone": "22891989-90"
    }, {
        "Id": "245",
        "BranchCode": "340",
        "BranchName": "كردستان",
        "Phone": "88616514-16"
    }, {
        "Id": "246",
        "BranchCode": "3401",
        "BranchName": "سمنان",
        "Phone": "023-33348450-6"
    }, {
        "Id": "247",
        "BranchCode": "3402",
        "BranchName": "شاهرود",
        "Phone": "023-32243786-92"
    }, {
        "Id": "248",
        "BranchCode": "341",
        "BranchName": "شهيد اندرزگو",
        "Phone": "22693920-22693923"
    }, {
        "Id": "249",
        "BranchCode": "342",
        "BranchName": "لواسان",
        "Phone": "021-26542206-7"
    }, {
        "Id": "250",
        "BranchCode": "343",
        "BranchName": "گلفام",
        "Phone": "19-26203817"
    }, {
        "Id": "251",
        "BranchCode": "344",
        "BranchName": "نصر شمالي",
        "Phone": "88249572-6"
    }, {
        "Id": "252",
        "BranchCode": "345",
        "BranchName": "ديباجي جنوبي",
        "Phone": "22783633-22783758"
    }, {
        "Id": "253",
        "BranchCode": "346",
        "BranchName": "فاز 2 اكباتان",
        "Phone": "44693266-8"
    }, {
        "Id": "254",
        "BranchCode": "347",
        "BranchName": "بلوار ارتش",
        "Phone": "22492352"
    }, {
        "Id": "255",
        "BranchCode": "348",
        "BranchName": "سردار جنگل",
        "Phone": "44620737"
    }, {
        "Id": "256",
        "BranchCode": "349",
        "BranchName": "پارک ساعي",
        "Phone": "88720817-18"
    }, {
        "Id": "257",
        "BranchCode": "350",
        "BranchName": "شهرک قائم",
        "Phone": "22473421"
    }, {
        "Id": "258",
        "BranchCode": "3501",
        "BranchName": "گرگان",
        "Phone": "017-32366601-4"
    }, {
        "Id": "259",
        "BranchCode": "3502",
        "BranchName": "گنبد كاووس",
        "Phone": "017-33232677"
    }, {
        "Id": "260",
        "BranchCode": "351",
        "BranchName": "جواديه",
        "Phone": "55685501-5"
    }, {
        "Id": "261",
        "BranchCode": "352",
        "BranchName": "ميرداماد",
        "Phone": "26406163-7"
    }, {
        "Id": "262",
        "BranchCode": "353",
        "BranchName": "رسالت",
        "Phone": "26317970-3"
    }, {
        "Id": "263",
        "BranchCode": "354",
        "BranchName": "آتي ساز",
        "Phone": "22342301-3"
    }, {
        "Id": "264",
        "BranchCode": "355",
        "BranchName": "فردوس غربي",
        "Phone": "44176370-1"
    }, {
        "Id": "265",
        "BranchCode": "356",
        "BranchName": "شهيد سليماني",
        "Phone": "22391454"
    }, {
        "Id": "266",
        "BranchCode": "357",
        "BranchName": "چهار دانگه",
        "Phone": "55277321-8"
    }, {
        "Id": "267",
        "BranchCode": "358",
        "BranchName": "فرخي يزدي",
        "Phone": "22885202-3"
    }, {
        "Id": "268",
        "BranchCode": "359",
        "BranchName": "صاحبقرانيه",
        "Phone": "26124408-10"
    }, {
        "Id": "269",
        "BranchCode": "360",
        "BranchName": "آجودانيه",
        "Phone": "22821456-22299528"
    }, {
        "Id": "270",
        "BranchCode": "3601",
        "BranchName": "اردبيل",
        "Phone": "045-33260880-3"
    }, {
        "Id": "271",
        "BranchCode": "3602",
        "BranchName": "حافظ اردبيل",
        "Phone": "045-33716744"
    }, {
        "Id": "272",
        "BranchCode": "361",
        "BranchName": "شميران",
        "Phone": "22733379-80"
    }, {
        "Id": "273",
        "BranchCode": "362",
        "BranchName": "جنت آباد جنوبي",
        "Phone": "44484220-23"
    }, {
        "Id": "274",
        "BranchCode": "363",
        "BranchName": "سمنگان",
        "Phone": "77697351-3"
    }, {
        "Id": "275",
        "BranchCode": "364",
        "BranchName": "ديباجي شمالي",
        "Phone": "26112630-2 26112449"
    }, {
        "Id": "276",
        "BranchCode": "365",
        "BranchName": "جوانان",
        "Phone": "26402672-5"
    }, {
        "Id": "277",
        "BranchCode": "366",
        "BranchName": "اختياريه شمالي",
        "Phone": "22580132"
    }, {
        "Id": "278",
        "BranchCode": "367",
        "BranchName": "فرمانيه",
        "Phone": "22696132-6"
    }, {
        "Id": "279",
        "BranchCode": "368",
        "BranchName": "زمرد",
        "Phone": "22890742-6"
    }, {
        "Id": "280",
        "BranchCode": "369",
        "BranchName": "شيان لويزان",
        "Phone": "22987630-22987623"
    }, {
        "Id": "281",
        "BranchCode": "370",
        "BranchName": "چهارراه اسكندري",
        "Phone": "66927845"
    }, {
        "Id": "282",
        "BranchCode": "3701",
        "BranchName": "خرم آباد",
        "Phone": "066-33331550-4"
    }, {
        "Id": "283",
        "BranchCode": "3702",
        "BranchName": "بروجرد",
        "Phone": "066-42616841-6"
    }, {
        "Id": "284",
        "BranchCode": "371",
        "BranchName": "سورنا تهران",
        "Phone": "88544195-8"
    }, {
        "Id": "285",
        "BranchCode": "372",
        "BranchName": "ظفر تهران",
        "Phone": "22901497-9"
    }, {
        "Id": "286",
        "BranchCode": "373",
        "BranchName": "سنايي",
        "Phone": "88317284-5"
    }, {
        "Id": "287",
        "BranchCode": "374",
        "BranchName": "ميرعماد",
        "Phone": "88538053-7"
    }, {
        "Id": "288",
        "BranchCode": "375",
        "BranchName": "فلامك تهران",
        "Phone": "88579006-7"
    }, {
        "Id": "289",
        "BranchCode": "376",
        "BranchName": "ميدان خراسان",
        "Phone": "33554202"
    }, {
        "Id": "290",
        "BranchCode": "377",
        "BranchName": "مژده",
        "Phone": "22757335-6"
    }, {
        "Id": "291",
        "BranchCode": "378",
        "BranchName": "شهيد بهزادي",
        "Phone": "22431463-65"
    }, {
        "Id": "292",
        "BranchCode": "379",
        "BranchName": "شعبه شهيد پايدار فرد",
        "Phone": "22792158"
    }, {
        "Id": "293",
        "BranchCode": "380",
        "BranchName": "كوي فراز",
        "Phone": "22123487"
    }, {
        "Id": "294",
        "BranchCode": "3801",
        "BranchName": "شهرکرد",
        "Phone": "038-32244482-3"
    }, {
        "Id": "295",
        "BranchCode": "381",
        "BranchName": "سه راه تهران ويلا",
        "Phone": "66532283"
    }, {
        "Id": "296",
        "BranchCode": "382",
        "BranchName": "چهارراه اکباتان",
        "Phone": "33960483"
    }, {
        "Id": "297",
        "BranchCode": "383",
        "BranchName": "بورس کالا",
        "Phone": "88896116-9"
    }, {
        "Id": "298",
        "BranchCode": "384",
        "BranchName": "خيابان استخر",
        "Phone": "77043004-6"
    }, {
        "Id": "299",
        "BranchCode": "385",
        "BranchName": "شهر قدس",
        "Phone": "46855753"
    }, {
        "Id": "300",
        "BranchCode": "386",
        "BranchName": "بازار کفاشها",
        "Phone": "55588391-5"
    }, {
        "Id": "301",
        "BranchCode": "387",
        "BranchName": "ميدان بني هاشم",
        "Phone": "26319940-2"
    }, {
        "Id": "302",
        "BranchCode": "388",
        "BranchName": "خاني آباد نو",
        "Phone": "55030731"
    }, {
        "Id": "303",
        "BranchCode": "389",
        "BranchName": "پامنار",
        "Phone": "33955502"
    }, {
        "Id": "304",
        "BranchCode": "390",
        "BranchName": "بام تهران",
        "Phone": "22078138"
    }, {
        "Id": "305",
        "BranchCode": "3901",
        "BranchName": "جهانشهر کرج",
        "Phone": "026-34444488"
    }, {
        "Id": "306",
        "BranchCode": "3902",
        "BranchName": "ميدان مادر کرج",
        "Phone": "026-32700002-3-4-5"
    }, {
        "Id": "307",
        "BranchCode": "3903",
        "BranchName": "رجائي شهر",
        "Phone": "026-34478554-34478514-"
    }, {
        "Id": "308",
        "BranchCode": "3904",
        "BranchName": "کرج",
        "Phone": "026-32237834-40"
    }, {
        "Id": "309",
        "BranchCode": "3905",
        "BranchName": "شهريار",
        "Phone": "65268974-6"
    }, {
        "Id": "310",
        "BranchCode": "3906",
        "BranchName": "عظيميه کرج",
        "Phone": "026-32543991-7"
    }, {
        "Id": "311",
        "BranchCode": "3907",
        "BranchName": "مهرشهر",
        "Phone": "026-33328030-50-55-33-"
    }, {
        "Id": "312",
        "BranchCode": "3908",
        "BranchName": "گلشهر كرج",
        "Phone": "026-34679489-92"
    }, {
        "Id": "313",
        "BranchCode": "3909",
        "BranchName": "فرديس کرج",
        "Phone": "026-36664076-9"
    }, {
        "Id": "314",
        "BranchCode": "391",
        "BranchName": "بازار بلور فروشان",
        "Phone": "55351576-82"
    }, {
        "Id": "315",
        "BranchCode": "3910",
        "BranchName": "آزادي رجائي شهر كرج",
        "Phone": "026-34206521"
    }, {
        "Id": "316",
        "BranchCode": "3911",
        "BranchName": "طالقاني کرج",
        "Phone": "32238602-026"
    }, {
        "Id": "317",
        "BranchCode": "392",
        "BranchName": "ونک پارک",
        "Phone": "88614213- 88623412"
    }, {
        "Id": "318",
        "BranchCode": "393",
        "BranchName": "تهران نو",
        "Phone": "77485743-4"
    }, {
        "Id": "319",
        "BranchCode": "394",
        "BranchName": "بهار شمالي",
        "Phone": "77655795-97"
    }, {
        "Id": "320",
        "BranchCode": "395",
        "BranchName": "شهرک آپادانا",
        "Phone": "44672304-7"
    }, {
        "Id": "321",
        "BranchCode": "396",
        "BranchName": "شهيد فلاحي",
        "Phone": "22710985"
    }, {
        "Id": "322",
        "BranchCode": "397",
        "BranchName": "شهرآرا",
        "Phone": "88486806-7"
    }, {
        "Id": "323",
        "BranchCode": "398",
        "BranchName": "ورامين",
        "Phone": "36263886"
    }, {
        "Id": "324",
        "BranchCode": "399",
        "BranchName": "دولت",
        "Phone": "22791805"
    }, {
        "Id": "325",
        "BranchCode": "4001",
        "BranchName": "کيش",
        "Phone": "076-44452531-8"
    }, {
        "Id": "326",
        "BranchCode": "4002",
        "BranchName": "قشم",
        "Phone": "076-35222983-4"
    }, {
        "Id": "327",
        "BranchCode": "401",
        "BranchName": "دلاوران",
        "Phone": "77189656-9"
    }, {
        "Id": "328",
        "BranchCode": "402",
        "BranchName": "بابا طاهر",
        "Phone": "22490023-25"
    }, {
        "Id": "329",
        "BranchCode": "403",
        "BranchName": "جنت آباد شمالي",
        "Phone": "44864940-1"
    }, {
        "Id": "330",
        "BranchCode": "404",
        "BranchName": "مقصود بيک",
        "Phone": "22393135-7"
    }, {
        "Id": "331",
        "BranchCode": "405",
        "BranchName": "ازگل",
        "Phone": "22474892"
    }, {
        "Id": "332",
        "BranchCode": "406",
        "BranchName": "صدف تهرانسر",
        "Phone": "44549597"
    }, {
        "Id": "333",
        "BranchCode": "407",
        "BranchName": "شهرک لاله",
        "Phone": "22196520"
    }, {
        "Id": "334",
        "BranchCode": "408",
        "BranchName": "فشم",
        "Phone": "26504731"
    }, {
        "Id": "335",
        "BranchCode": "409",
        "BranchName": "برج تهران",
        "Phone": "88488613"
    }, {
        "Id": "336",
        "BranchCode": "411",
        "BranchName": "آيت الله کاشاني شرقي",
        "Phone": "44967752"
    }, {
        "Id": "337",
        "BranchCode": "414",
        "BranchName": "کاشانک",
        "Phone": "26154158-021"
    }, {
        "Id": "338",
        "BranchCode": "415",
        "BranchName": "بورس اوراق بهادار تهران",
        "Phone": "26350384-26350333-26350554"
    }, {
        "Id": "339",
        "BranchCode": "416",
        "BranchName": "رباط کريم",
        "Phone": "021-56429420"
    }];
    for (var i = 0; i < branch.length; i++) {
        if (branch[i].BranchCode == branchCode) {
            selectedBranch = {
                BranchCode: branch[i].BranchCode,
                BranchName: branch[i].BranchName,
                BranchPhone: branch[i].Phone
            };
            break;
        }
    }
    if (callback) {
        callback(selectedBranch);
    }
    return selectedBranch;
}
//----------------------------------------------------------------------------------
util.hasUserAccessToPage = function(panelRolePage) {
    var userRoles = util.getUserGruopFromLocalStorage();
    if (panelRolePage && userRoles && userRoles.length > 0) {
        for (var i = 0; i < userRoles.length; i++) {
            if (userRoles[i].toLowerCase() == panelRolePage.toLowerCase()) {
                return true;
            }
        }
        return false;
    };
    return false;
}
//----------------------------------------------------------------------------------
util.getContractUserStatusText = function(status) {

    var contractUserStatus = '-';

    switch (status) {
        case "LOAN_CONTRACT_SUBSCRIPTION_WAITING_TO_INQUIRY":
            contractUserStatus = "در انتظار استعلام";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_INQUIRY_FAILED":
            contractUserStatus = "استعلام ناموفق";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_DELETED":
            contractUserStatus = "لغو عضویت";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_CONTACT_REGISTERED":
            contractUserStatus = "عضویت از طریق گروه مخاطبین";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_ISSUE_CREDIT_CARD_FAILED":
            contractUserStatus = "خطا در زمان صدور کارت اعتباری";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_WAITING_ISSUE_CREDIT_CARD":
            contractUserStatus = "در انتظار صدور کارت اعتباری";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_WAITING_TO_VERIFY":
            contractUserStatus = "در انتظار تایید عضویت در قرارداد";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_REGISTERED":
            contractUserStatus = "عضو شده در قرارداد";
            break;
        case "LOAN_CONTRACT_SUBSCRIPTION_WAITING_PARENT_CONTRACT_REGISTER":
            contractUserStatus = "وابسته به وضعیت در قرارداد والد";
            break;
    }
    return contractUserStatus;
}
//----------------------------------------------------------------------------------
util.getBusinessTypeText = function(businessType) {

    var businessTypeText = '-';
    switch (businessType) {
        case "BUSINESS_TYPE_HOMEMADE":
            businessTypeText = "خانگی";
            break;
        case "BUSINESS_TYPE_LEGAL_WITH_ECONOMIC_CODE":
            businessTypeText = "حقوقی با کد اقتصادی";
            break;
        case "BUSINESS_TYPE_LEGAL_WITHOUT_ECONOMIC_CODE":
            businessTypeText = "حقوقی بدون کد اقتصادی";
            break;
        case "BUSINESS_TYPE_PERSONAL_WITH_ECONOMIC_CODE":
            businessTypeText = "شخصی با کد اقتصادی";
            break;
        case "BUSINESS_TYPE_PERSONAL_WITHOUT_ECONOMIC_CODE":
            businessTypeText = "شخصی بدون کد اقتصادی";
            break;
        case "BUSINESS_TYPE_WHITE_LIST":
            businessTypeText = "لیست سفید";
            break;
    }
    return businessTypeText;
}
//----------------------------------------------------------------------------------
util.updateQueryStringParameter = function(uri, key, value) {
    if (!uri || uri == "") {
        uri = location.href;
    }
    var re = new RegExp("([?&])" + key + "=.*?(&|$)", "i");
    var separator = uri.indexOf('?') !== -1 ? "&" : "?";
    if (uri.match(re)) {
        uri = uri.replace(re, '$1' + key + "=" + value + '$2');
    } else {
        uri = uri + separator + key + "=" + value;
    }
    window.history.pushState(null, null, uri);

}
//----------------------------------------------------------------------------------
util.maskTextAndLimited = function(str, startIndex, endIndex, maskCount, replaceChar) {
    for (var i = 0; i < str.length; i++) {
        if (i >= startIndex && i <= endIndex) {
            if (i < (maskCount + startIndex)) {
                str = str.replaceAt(i, replaceChar);
            } else {
                str = str.replaceAt(i, " ");
            }

        }
    }

    return str.replaceAll(" ", "");
}
//--------------------------------------------------------------------------------------
util.isMobileNumberWithoutZero = function(mobile) {
    mobile = util.convertTOEn(mobile);
    if (mobile.trim() != "") {
        if ((mobile.trim().length == 11 && mobile.startsWith("09")) || (mobile.trim().length == 10 && mobile.startsWith("9"))) {
            var reg = new RegExp(/^\d+$/);
            return reg.test(mobile);
        }
    } else {
        return false;
    }
}
//--------------------------------------------------------------------------------------
util.refereshToken = function(token, callback) {

    console.log("start for refresh token ");

    var redirectUri = loginAddress;
    $.ajax({
        url: "/Auth/RefreshToken",
        type: "POST",
        data: {
            refreshToken: token.RefreshToken,
            deviceId: token.DeviceUid,
            currentUrl: window.location.href
        },
        success: function(successResponse) {
            if (!successResponse.HasError) {
                if (successResponse.Result) {
                    util.setTokenToCookie(successResponse.Result);
                    if (callback) {
                        callback();
                    }
                }
            } else {
                if (successResponse.HasError && successResponse.ErrorCode == 302) {
                    window.location.href = successResponse.ErrorMessage;
                } else {
                    util.clearCookieAndLocalStorage();
                    window.location.href = redirectUri;
                }
            }
        },
        error: function(e) {
            util.clearCookieAndLocalStorage();
            window.location.href = redirectUri;
        }
    });
}

//--------------------------------------------------------------------------------------
util.miladiStringToTimestamp = function(miladiDate) {
    if (miladiDate) {
        return Date.parse(miladiDate);
    }
    return 0;
}
//--------------------------------------------------------------------------------------
util.addSecondToTime = function(date, minutes) {
    if (date && minutes) {
        const second = new Date(date);
        const newMinutes = second.getSeconds() + minutes;
        second.setSeconds(newMinutes);
        return second;
    }
    return date;

}
//--------------------------------------------------------------------------------------
util.ajaxCallFunction = function(url, type, data, token, selectArea, successCallBack, errorCallBack) {
    $.ajax({
        url: url,
        type: type,
        data: data,
        headers: {
            "X-Requested-With": "XMLHttpRequest"
        },
        success: function(result) {
            util.setOtt(result.Ott)
            successCallBack && successCallBack(result);
        },
        error: function(e) {
            if (e.status === 401 || e.status === 403) {
                var accessDeniedUrl = e.getResponseHeader("redirectUrl");
                var redirectUri = loginAddress;
                if (accessDeniedUrl) {
                    redirectUri = accessDeniedUrl;
                }
                window.location.href = redirectUri;
            } else {
                errorCallBack && errorCallBack(e);
            }
        }
    });
}
//--------------------------------------------------------------------------------------
util.isNeedCallRefreshToken = function(objToken) {

    if (objToken) {
        var dateTimeNow = util.miladiStringToTimestamp(new Date().toUTCString());
        var exp = util.miladiStringToTimestamp(objToken.Expire);
        var expDateTime = util.addSecondToTime(objToken.Expire, -(objToken.InactiveTime));
        var inactiveTime = util.miladiStringToTimestamp(expDateTime);
        if (exp > dateTimeNow && dateTimeNow <= inactiveTime) {
            return false;
        } else {
            return true;
        }
    } else {
        var redirectUri = loginAddress;
        window.location.href = redirectUri;
    }
}
//--------------------------------------------------------------------------------------
util.setUserGruopToLocalStorage = function(usergroup) {
    if (usergroup) {
        console.log(usergroup);
        localStorage.setItem(localStorageUserGroup, JSON.stringify(usergroup));
    }
}
util.getUserGruopFromLocalStorage = function() {
    var userGroupStorage = localStorage.getItem(localStorageUserGroup);
    if (userGroupStorage) {
        return JSON.parse(userGroupStorage);
    }
    return null;
}
util.removeUserGruopFromLocalStorage = function() {
    localStorage.removeItem(localStorageUserGroup);
}
//--------------------------------------------------------------------------------------
util.setAreaPanelToLocalStorage = function(areaPanel) {
    if (areaPanel) {
        localStorage.setItem(localStorageAreaPanel, JSON.stringify(areaPanel));
    }
}
util.getAreaPanelFromLocalStorage = function() {

    var areaPanelStorage = localStorage.getItem(localStorageAreaPanel);
    if (areaPanelStorage) {
        return JSON.parse(areaPanelStorage);
    }
    return null;
}
util.removeAreaPanelFromLocalStorage = function() {
    localStorage.removeItem(localStorageAreaPanel);
}
//--------------------------------------------------------------------------------------
util.setTokenToCookie = function(token) {
    if (token) {
        $.cookie(tokenCookie, JSON.stringify(token), {
            path: '/;SameSite=Strict'
        });
    }
}
util.getTokenFromCookie = function() {
    if ($.cookie(tokenCookie)) {
        return JSON.parse($.cookie(tokenCookie));
    }
    return null;
}
util.removeTokenfromCookie = function() {
    $.removeCookie(tokenCookie, {
        path: '/'
    });
}
//--------------------------------------------------------------------------------------
util.setOtt = function(ott) {
    if (ott) {
        if ($.cookie(tokenCookie)) {
            var token = JSON.parse($.cookie(tokenCookie));
            token.Ott = ott;
            $.cookie(tokenCookie, JSON.stringify(token), {
                path: '/;SameSite=Strict'
            });
        }
    }
}
//--------------------------------------------------------------------------------------
util.setUserInfoToCookie = function(userInfo) {
    if (userInfo) {
        $.cookie(userInfoCookie, JSON.stringify(userInfo), {
            path: '/;SameSite=Strict'
        });
    }
}
util.getUserInfofromCookie = function() {
    if ($.cookie(userInfoCookie)) {
        return JSON.parse($.cookie(userInfoCookie));
    } else {
        return null
    }
}
util.removeUserInfofromCookie = function() {
    $.removeCookie(userInfoCookie, {
        path: '/'
    });
}
//--------------------------------------------------------------------------------------
util.setSelectedAreaToCookie = function(selectedArea) {
    $.cookie(selectedAreaCookie, null);
    if (selectedArea) {
        $.cookie(selectedAreaCookie, JSON.stringify(selectedArea), {
            path: '/;SameSite=Strict'
        });
    }
}
util.getSelectedAreaFromCookie = function() {
    if ($.cookie(selectedAreaCookie)) {
        return JSON.parse($.cookie(selectedAreaCookie));
    }
    return null;
}
util.removeSelectedAreafromCookie = function() {
    $.removeCookie(selectedAreaCookie, {
        path: '/'
    });
}
//--------------------------------------------------------------------------------------
util.clearCookieAndLocalStorage = function() {
    util.removeAreaPanelFromLocalStorage();
    util.removeUserGruopFromLocalStorage();
    util.removeUserInfofromCookie();
    util.removeTokenfromCookie();
    util.removeSelectedAreafromCookie();
    $.removeCookie(Activity, {
        path: '/'
    });
}
//----------------------------------------------------------------------------------	
util.getGuid = function() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0,
            v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}
//----------------------------------------------------------------------------------	
util.getGuarantorText = function(guarantor) {
    var guarantorText = '-';
    switch (guarantor) {
        case "LOAN_GUARANTOR_CREDIT_CARD_BPI":
            guarantorText = "کارت اعتباری";
            break;
        case "LOAN_GUARANTOR_NO_GUARANTOR":
            guarantorText = "بدون ضامن";
            break;
        case "LOAN_GUARANTOR_PASARGAD":
            guarantorText = "بانک پاسارگاد";
            break;
        case "LOAN_GUARANTOR_JUSTICE_SHARE":
            guarantorText = "سهام عدالت";
            break;
        default:
            guarantorText = "-";
    }
    return guarantorText;
}
//----------------------------------------------------------------------------------
util.logout = function(logoutAddress) {
    var tokenObj = util.getTokenFromCookie();
    if (!tokenObj) {
        console.log("login -> token obj is null!");
        window.location.href = logoutAddress;
    }
    util.ajaxCall(logoutAddress,
        "POST", {
            deviceId: tokenObj.DeviceUid
        },
        function(successResponse) {
            if (!successResponse.HasError) {
                util.clearCookieAndLocalStorage();
                console.log("login -> logout success!");
                window.location.href = successResponse.Result;
            } else {
                util.clearCookieAndLocalStorage();
                console.log("login -> error in logout!");
                window.location.href = successResponse.Result;
            }
        },
        function() {
            util.clearCookieAndLocalStorage();
        });
}
//----------------------------------------------------------------------------------
util.showDebitCard = function(pan, char, isReverse) {

    if (!/^\d+$/.test(pan)) {
        return pan;
    }
    if (pan && pan.length >= 16) {
        var arrayPan = pan.toString().match(/.{1,4}/g);
        var splitPan = "";
        if (!char) {
            char = "-";
        }
        for (var i = 0; i < arrayPan.length; i++) {
            if (i == 0) {
                splitPan += arrayPan[i]
            } else {
                splitPan += char + arrayPan[i]
            }
        }
        if (isReverse) {
            return splitPan.split("-").reverse().join("-");
        }
        return splitPan;
    }
    return pan;
}
//----------------------------------------------------------------------------------
util.getStatusLoan = function(loanStatus) {
    var loanStatusText = '-';
    switch (loanStatus) {
        case "LOAN_STATUS_CREATED":
            loanStatusText = "ایجاد شده";
            break;
        case "LOAN_STATUS_REVOKED":
            loanStatusText = "لغو شده";
            break;
        case "LOAN_GUARANTOR_PASARGAD":
            loanStatusText = "بانک پاسارگاد";
            break;
        case "LOAN_STATUS_CANCELED":
            loanStatusText = "کنسل شده";
            break;
        case "LOAN_STATUS_DONE":
            loanStatusText = "پرداخت شده";
            break;
        case "LOAN_STATUS_WAITING_TO_CREATE":
            loanStatusText = "در انتظار ایجاد";
            break;
        case "LOAN_STATUS_PROCESSING_PAYMENT":
            loanStatusText = "در حال پردازش پرداخت";
            break;
        default:
            loanStatusText = "-";
    }
    return loanStatusText;
}
//-------------------------------------------------------------
util.showDescriptionByTooltip = function(description, limiter, optionalChar, positionTooltip = "top") {
    if (description && description.length > limiter) {
        return '<span class="cursor-pointer" data-toggle="tooltip" data-placement="' + positionTooltip + '" title="" data-original-title="' + description + '">' + util.limitedStringChar(description, limiter, optionalChar) + '</span>'
    } else {
        return description;
    }
    return "-";
}

//----------------------------------------------------------------------------
util.sayyahType = function(sayyahType) {
    var statusText = "-";
    switch (sayyahType) {
        case "SAYYAH_QUEUE_OPERATION_TYPE_UNBLOCK":
            statusText = "رفع مسدودی";
            break;
        case "SAYYAH_QUEUE_OPERATION_TYPE_BLOCK":
            statusText = "مسدودی";
            break;
        case "SAYYAH_QUEUE_OPERATION_TYPE_ADD_OWNER":
            statusText = "افزودن صاحب حساب";
            break;
        case "SAYYAH_QUEUE_OPERATION_TYPE_REMOVE_OWNER":
            statusText = "حذف صاحب حساب";
            break;
        case "SAYYAH_QUEUE_OPERATION_TYPE_REGISTER":
            statusText = "ثبت در سیاح";
            break;
        default:
            statusText = "-";
            break;
    }
    return statusText;
}
//----------------------------------------------------------------------------
util.sayyahStatus = function(sayyahStatus) {
    var sayyahStatusText = "-";
    switch (sayyahStatus) {
        case "SAYYAH_QUEUE_OPERATION_STATUS_CREATED":
            sayyahStatusText = "ایجاد شده";
            break;
        case "SAYYAH_QUEUE_OPERATION_STATUS_FAILED":
            sayyahStatusText = "ناموفق";
            break;
        case "SAYYAH_QUEUE_OPERATION_STATUS_DONE":
            sayyahStatusText = "موفق";
            break;
        case "SAYYAH_QUEUE_OPERATION_STATUS_PERIODIC_RETRY":
            sayyahStatusText = "در حال استعلام مجدد";
            break;
        default:
            sayyahStatusText = "-";
            break;
    }
    return sayyahStatusText;
}
//----------------------------------------------------------------------------------
util.getAccountBillEntityType = function(entityType) {
    var entityTypeText = "-"
    if (entityType) {
        switch (entityType) {
            case "Invoice":
                entityTypeText = "خرید";
                break;
            case "BlockInfo":
                entityTypeText = "مسدودی";
                break;
            case "Commission":
                entityTypeText = "کارمزد";
                break;
            case "TransferToMe":
                entityTypeText = "انتقال بین حساب های کاربر";
                break;
            case "CreditInvoice":
                entityTypeText = "افزایش اعتبار";
                break;
            case "TransferToUser":
                entityTypeText = "انتقال  اعتبار کاربر به کاربر";
                break;
            case "SettlementRequest":
                entityTypeText = "درخواست تسویه";
                break;
            case "TransferToContact":
                entityTypeText = "انتقال اعتبار به مخاطب";
                break;
            case "TransferToFollower":
                entityTypeText = "انتقال اعتبار به مشتری";
                break;
            case "DelegationRuleUsage":
                entityTypeText = "انتقال اعتبار به وسیله تفویض اعتبار";
                break;
            default:
                entityTypeText = "-";
        }
    }
    return entityTypeText;
}
//----------------------------------------------------------------------------------
util.groupCard = function groupCard(group) {
    var groupText = "-";
    switch (group) {
        case "CARD_GROUP_TYPE_USUAL_POD":
            groupText = "عادی حساب دیجیتال پاد";
            break;
        case "CARD_GROUP_TYPE_CULTURAL_CASH":
            groupText = "صندوق ذخیره فرهنگیان";
            break;
        case "CARD_GROUP_TYPE_CHEAP_POD":
            groupText = "پادی ارزان قیمت";
            break;
        case "CARD_GROUP_TYPE_AUTISM_ASSOCIATION":
            groupText = "انجمن اتیسم";
            break;
        case "CARD_GROUP_TYPE_ELECTRONIC_CARDS":
            groupText = "الکترونیکی";
            break;
        case "CARD_GROUP_TYPE_BANK_COLLEAGUES":
            groupText = "همکاران بانک";
            break;
        case "CARD_GROUP_TYPE_MOFID_BROKER":
            groupText = "کارگزاری مفید";
            break;
        default:
            groupText = "-";
            break;
    }
    return groupText;
}

//=======================================================================================
util.getInstallmentStatusText = function(status) {

    var statusText = "-";
    switch (status) {
        case "INSTALLMENT_STATUS_CREATED":
            statusText = "ایجاد شده";
            break;
        case "INSTALLMENT_STATUS_CANCELED":
            statusText = "کنسل شده";
            break;
        case "INSTALLMENT_STATUS_DONE":
            statusText = "پرداخت شده";
            break;
        case "INSTALLMENT_STATUS_WAITING_FOR_BANK_SETTLEMENT":
            statusText = "در انتظار تسویه در بانک";
            break;
        case "INSTALLMENT_STATUS_PRE_SETTLED":
            statusText = "تسویه زودتر از موعد شده";
            break;
        case "INSTALLMENT_STATUS_DELETED":
            statusText = "حذف شده";
            break;
        case "INSTALLMENT_STATUS_DEFERRED":
            statusText = "پرداخت معوق";
            break;
        case "INSTALLMENT_STATUS_INCOMPLETE_PAYMENT":
            statusText = "پرداخت ناقص";
            break;
        case "INSTALLMENT_STATUS_REVOKED":
            statusText = "لغو شده";
            break;
        case "INSTALLMENT_STATUS_PROCESSING_PAYMENT":
            statusText = "در حال پردازش پرداخت";
            break;
    }

    return statusText;
}
//----------------------------------------------------------------------------------
util.stripScripts = function(s) {
    var div = document.createElement('div');
    div.innerHTML = s;
    var scripts = div.getElementsByTagName('script');
    var i = scripts.length;
    while (i--) {
        scripts[i].parentNode.removeChild(scripts[i]);
    }
    return div.innerHTML;
}
//----------------------------------------------------------------------------------
util.removeTags = function(str) {
    if ((str === null) || (str === '')) {
        return false;
    } else {
        str = str.toString();
    }
    return str.replace(/(<([^>]+)>)/ig, '');
}
//----------------------------------------------------------------------------------
util.copyToClipboard = function(text, showMessage, successMessage, context) {

    var textArea = document.createElement("textarea");
    textArea.value = text;

    if (context) {
        context.parentNode.insertBefore(textArea, context);
    } else {
        document.body.appendChild(textArea);
    }

    textArea.select();

    try {
        document.execCommand('copy');
    } catch (err) {
        console.log('Oops, unable to copy', err);
    }

    if (context) {
        context.parentNode.removeChild(textArea, context);
    } else {
        document.body.removeChild(textArea);
    }


    if (showMessage) {
        if (successMessage) {
            util.SuccessMessage(successMessage);
        } else {
            util.SuccessMessage("کپی انجام شد");
        }
    }
}
//----------------------------------------------------------------------------------
util.isUrlValid = function(urlValue) {
    var urlRegex = /^(https?|s?ftp):\/\/(((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:)*@)?(((\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5])\.(\d|[1-9]\d|1\d\d|2[0-4]\d|25[0-5]))|((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?)(:\d*)?)(\/((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)+(\/(([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)*)*)?)?(\?((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|[\uE000-\uF8FF]|\/|\?)*)?(#((([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(%[\da-f]{2})|[!\$&'\(\)\*\+,;=]|:|@)|\/|\?)*)?$/i;
    if (urlValue, urlRegex.test(urlValue)) {
        return true;
    }
    return false;
}
//----------------------------------------------------------------------------------
util.isMobileDevice = function() {
    if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
        return true;
    }
    return false;
}
//----------------------------------------------------------------------------------
util.isValidInputValue = function(value) {
    if (value && typeof value == "string") {
        var trimValue = value.trim();
        var checkVal = new RegExp('(javascript:|<[^>]*|</[^>]*)');
        if (checkVal.test(trimValue)) {
            return false;
        }
    }
    return true;
}
//----------------------------------------------------------------------------------
util.ajaxCallByFormData = function(url, type, data, contentType, processData, successCallBack, errorCallBack) {

    if (navigator.onLine == false) {
        errorCallBack("شما آفلاین هستید!");
        util.showModalError("شما آفلاین هستید!");
        console.log("offline")
        return false;
    }
    if (data) {
        for (const key of data.keys()) {
            var value = data.get(key);
            if (typeof value == "number" || util.isNumber(value)) {
                //console.log("----------", data[key]);
                data[key] = util.convertTOEn(data[key]);
            }
            if (!util.isValidInputValue(value)) {
                if (errorCallBack) {
                    errorCallBack("مقدار ورودی غیر معتبر است")
                }
                util.showModalError("مقدار ورودی غیر معتبر است");
                console.log("input is not valid : " + value);
                return false;
            }
        }
    }
    $.ajax({
        url: url,
        type: type,
        contentType: contentType,
        processData: processData,
        data: data,
        success: function(result) {
            successCallBack && successCallBack(result);
        },
        error: function(e) {

            if (e.status === 401) {

                var serverAddress = e.getResponseHeader("ServerAddress");
                var ssoAddress = e.getResponseHeader("SSOAddress");
                var clientId = e.getResponseHeader("ClientId");
                var currentFullUrl = window.location.href;

                //-----------
                var req = {
                    uri: currentFullUrl
                };
                //-----------
                var redirectUri = "Auth/LoginCallback";
                if (currentFullUrl.toLowerCase().contains("/manage/")) {
                    redirectUri = "Auth/ManagerLoginCallback";
                } else if (currentFullUrl.toLowerCase().contains("/users/")) {
                    redirectUri = "Auth/UserLoginCallback";
                } else if (currentFullUrl.toLowerCase().contains("/callcenter/")) {
                    redirectUri = "Auth/CallCenterLoginCallback";
                }
                //-----------
                var ssoPromptParameter = "";
                //if (currentFullUrl.toLowerCase().contains("/pbc/"))
                ssoPromptParameter = "&prompt=none";
                //-----------
                var state = window.btoa(JSON.stringify(req));
                //-----------

                var redirectUrl = ssoAddress + "/oauth2/authorize/?client_id=" + clientId + "&response_type=code&state=" + state + "&redirect_uri=" + serverAddress + "/" + redirectUri + "/" + ssoPromptParameter;

                window.location.href = redirectUrl;

            } else {
                errorCallBack && errorCallBack(e);
            }

        }
    });

}
//----------------------------------------------------------------------------------
util.getCurrentUserIdFromCookie = function() {
    var userObj = util.getUserInfofromCookie();
    if (userObj) {
        if (userObj.id)
            return userObj.id;
        return userObj.Id;
    }
    return null;
}
//----------------------------------------------------------------------------------
util.getUserIdentifier = function(value) {
    var lastPart = util.getCurrentUserIdFromCookie().split('-').pop();
    return lastPart.slice(-5);
}
//---------------------------------------------------------------------------------—
util.getServiceResultContent = function(data, successMessage, btnText, extraBtn) {

    var result = "";

    if (successMessage) {
        result = "<div class='alert pod-alert-success text-center m-b-30 m-t-20'>\
                    <i class='material-icons' style='font-size: 20px;position: relative;top: 5px;'>done</i>\
                    " + successMessage + "\
                  </div>";
    }

    var finalBtnText = "بازگشت";
    if (btnText && btnText != "") {
        finalBtnText = btnText;
    }

    if (extraBtn) {

        result = result + data + "<div class='text-left m-t-20'>\
                                     " + extraBtn + "\
                                    <a href='javascript:;' class='btn btn-primary btn-lg backToServiceForm'>" + finalBtnText + "</a>\
                                </div>";

    } else {

        result = result + data + "<div class='text-left m-t-20'>\
                                     <a href='javascript:;' class='btn btn-primary btn-lg backToServiceForm'>" + finalBtnText + "</a>\
                                 </div>";

    }

    return result;
}

//--------------------------------------------------------------
util.checkNull = function(value) {
    if (value == null) return '-';
    return value;
}
//--------------------------------------------------------------

util.checkNullReturnEmpty = function(value) {
    if (value == null) return '';
    return value;
}
//=======================================================================================