function users_Grants(params) {

    var report_size = 10;
    var sendData = {
        pageNumber: 1,
        size: report_size,
        __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
    };
    var totalData;
    var paginationClass;
    var openedRowArray = [];
    //---------------------------------------------------------------------
    function init() {

        if (!params.defaultData.HasError) {

            totalData = params.defaultData.Result;

            paginationClass = null;
            paginationClass = new DataPagination({

                data: totalData,
                paginationTotalRow: params.defaultData.Count,
                paginationSize: report_size,
                pageNumber: 1,
                paginationContainer: $("#grants_result_pagination"),
                tableContainer: $("#grants_result_table"),
                view: "card",
                alert_resultNotFound: "موردی یافت نشد",
                showDetail: false,
                showAlertInFirstCall_resultNotFound: false,
                mapping: [
                    {
                        fieldName: "1", fieldText: "", fieldType: "function", fieldMap: function (data) {

                            var scopeText = "تعیین نشده است!";
                            if (data.scopes && data.scopes.length > 0) {
                                scopeText = "<ul class='m-t-20' style='line-height:25px;'>";
                                for (var i = 0; i < data.scopes.length; i++) {

                                    var _text = "";
                                    var _isValid = true;    
                                    switch (data.scopes[i]) {
                                        case "profile": _text = "پروفایل کاربری"; break;
                                        case "profile_write": _text = "ویرایش پروفایل کاربری"; break;
                                        case "email": _text = "آدرس ایمیل"; break;
                                        case "email_write": _text = "ویرایش آدرس ایمیل"; break;
                                        case "phone": _text = "شماره موبایل"; break;
                                        case "phone_write": _text = "ویرایش شماره موبایل"; break;
                                        case "address": _text = "آدرس"; break;
                                        case "address_write": _text = "ویرایش آدرس"; break;
                                        case "legal": _text = "اطلاعات حقوقی"; break;
                                        case "legal_write": _text = "ویرایش اطلاعات حقوقی"; break;
                                        case "activity": _text = "فعالیت ها"; break;
                                        case "client": _text = "کلیدهای اتصال"; break;
                                        case "client_write": _text = "ساخت کلید اتصال"; break;
                                        case "admin": _isValid = false; break;
                                        case "none": _isValid = false; break;
                                        default: _text = data.scopes[i];
                                    }

                                    if (_isValid)
                                        scopeText += "<li>" + _text + "</li>";
                                }

                                scopeText += "</ul>";
                            }
                            var clientDescription = "بدون توضیحات";
                            if (data.clientDescription && data.clientDescription != null) {
                                clientDescription = data.clientDescription;
                            }
                            console.log(data.clientDescription)
                            return '<div class="col-lg-12 col-md-12 col-sm-12 col-xs-12">\
                                    <div class="card">\
	                                    <div class="header bg-blue-grey collapsed" data-toggle="collapse" data-target="#collaps_' + data.clientId + '" aria-expanded="false" aria-controls="collaps_' + data.clientId + '">\
		                                    <h2>\
                                                ' + data.clientName + '\
                                                <small>' + clientDescription + '</small>\
                                            </h2>\
		                                    <ul class="header-dropdown m-r--5">\
			                                    <li class="dropdown">\
				                                    <a href="javascript:void(0);" class="dropdown-toggle" data-toggle="dropdown" role="button" aria-haspopup="true" aria-expanded="true">\
					                                    <i class="material-icons">more_vert</i>\
				                                    </a>\
				                                    <ul class="dropdown-menu pull-right">\
					                                    <li><a href="javascript:void(0);" class="removeGrant waves-effect waves-block" data-id="' + data.clientId + '"><i class="material-icons" style="color:#000 !important;">close</i> حذف دسترسی</a></li>\
				                                    </ul>\
			                                    </li>\
		                                    </ul>\
	                                    </div>\
	                                    <div class="body collapse" data-id="'+ data.clientId + '" id="collaps_' + data.clientId + '" aria-expanded="false">\
		                                    <div class="row">\
                                                <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">\
                                                    <b>دسترسی های اعطا شده توسط شما :</b>\
                                                    '+ scopeText + '\
                                                </div>\
                                                <div class="col-lg-6 col-md-6 col-sm-12 col-xs-12">\
                                                    <p style="line-height:30px;">در صورت تمایل میتوانید به یک کاربر دیگر اجازه دهید بجایتان وارد این پذیرنده شود‌. نام کاربری یا ایمیل یا شماره موبایل ‌کاربر جایگزین را وارد کنید :</p>\
                                                    <div class="row clear-fix" id="grantContainer_' + data.clientId + '">\
                                                        <div class="col-lg-4 col-md-4 col-sm-6 col-xs-12">\
                                                            <select class="grantType form-control">\
                                                                <option value="0" selected>-- نوع شناسایی --</option>\
                                                                <option value="username">نام کاربری</option>\
                                                                <option value="phone_number">شماره تماس</option>\
                                                                <option value="email">پست الکترونیک</option>\
                                                            </select>\
                                                        </div>\
                                                        <div class="col-lg-8 col-md-8 col-sm-6 col-xs-12">\
                                                            <div class="input-group">\
                                                                <div class="form-line">\
                                                                    <input type="text" class="grantText form-control" placeholder="شناسه را وارد نمایید" />\
                                                                </div>\
                                                            </div>\
                                                        </div>\
                                                        <div class="col-lg-4 col-md-4 col-sm-6 col-xs-12">\
                                                            <b>عبارت تصادفی <span class="userPanel-requiredField">*</span></b>\
                                                            <div class="input-group">\
                                                                <div class="form-line">\
                                                                    <input type="text" id="txtAddCaptcha-'+ data.clientId + '" class="form-control validationElement" placeholder="عبارت تصادفی را وارد نمایید"\
                                                                            maxlength="10" autocomplete="off"\
                                                                            data-valinputtype="text" data-valtype="string" data-valrequired="true" data-valmaxlen="10" data-valminlen="3" data-valfieldname="عبارت تصادفی" />\
                                                                </div>\
                                                                <div class="validationMessageContent" for="txtAddCaptcha-'+ data.clientId + '"></div>\
                                                            </div>\
                                                        </div>\
                                                        <div class="col-lg-4 col-md-4 col-sm-6 col-xs-12">\
                                                            <div style="position: relative">\
                                                                <img class="captchaImage m-t-15" alt="sheba captcha" id="addSrcCaptcha-'+ data.clientId + '"\
                                                                        src="'+ params.srcHashUrl + '" />\
                                                                <a href="javascript:;" id="refreshAddCaptcha" data-id='+ data.clientId + ' class="refreshCaptchaLink"><i class="material-icons">autorenew</i></a>\
                                                            </div>\
                                                            <small class="descriptionCaptcha">به حروف کوچک و بزرگ حساس نیست</small>\
                                                            <input type="hidden"  id="addHash-'+ data.clientId + '" />\
                                                        </div>\
                                                        <div class="col-lg-4 col-md-4 col-sm-6 col-xs-12 text-left m-t-20">\
                                                            <a href="javascript:;" class="addGrant btn btn-primary btn-lg" data-id="'+ data.clientId + '">ثبت کاربر</a>\
                                                        </div>\
                                                    </div>\
                                                    <div class="row-clear-fix">\
                                                        <div class="col-lg-12" style="padding: 0;" id="grantListContainer_' + data.clientId + '">\
                                                            <i class=" fa fa-2x fa-spinner fa-spin"></i>\
                                                        </div>\
                                                    </div>\
                                                </div>\
                                            </div>\
                                        </div>\
                                    </div>\
                                </div>';
                        }
                    }
                ],
                rowIdentifier: "id",
                selectPage: function (num, totalRow) {
                    selectNewPage(num);
                },
                isFirst: true
            });
        }
        else {
            util.showModalError(params.defaultData.ErrorMessage);
        }

        initEvent();

    }
    //---------------------------------------------------------------------
    function initEvent() {

        $("#grants_result_table").on("click", "a.removeGrant", function () {
            var _elem = $(this);
            getConfirm("آیا از حذف این دسترسی اطمینان دارید؟", function () {
                removeGrant(_elem);
            });

        });

        $("#grants_result_table").on("click", "a.addGrant", function () {
            addGrantUser($(this));
        });

        $("body").on("click", "a.removeUserGrant", function () {
            var clientId = $(this).attr("data-clientid");
            var identity = $(this).attr("data-username");
            getConfirm("از حذف این کاربر اطمینان دارید؟", function () {
                removeDelegation(clientId, identity);
            }, null, "btn-primary", "btn-default");
        });

        $("body").on("show.bs.collapse hide.bs.collapse", function (e) {
            var id = e.target.getAttribute("data-id");
            if (e.type == "show") {
                doGetCaptcha($("#addSrcCaptcha-" + id + ""), $("#addHash-" + id + ""))
                if (openedRowArray  && openedRowArray.find(c => c == id) == undefined) {
                    getUserGrants(id);
                    openedRowArray.push(id);
                }
            }

        })
        $("#grants_result_table").on("click", "#refreshAddCaptcha", function () {
            var id = $(this).attr("data-id");
            doGetCaptcha($("#addSrcCaptcha-" + id + ""), $("#addHash-" + id + ""));
        });
    }
    //---------------------------------------------------------------------
    function removeGrant(elem) {

        if (elem) {

            var removeGrantSendData = {
                id: elem.attr("data-id"),
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            }

            elem.addClass("disable");

            util.ajaxCall(params.rg,
                'POST',
                removeGrantSendData,
                function (successResponse) {

                    if (!successResponse.HasError) {

                        util.showModalSuccess("عملیات با موفقیت انجام شد",
                            2000,
                            function () {
                                location.reload();
                            });

                    }
                    else {
                        elem.removeClass("disable");
                        util.showModalError(successResponse.ErrorMessage);
                    }

                },
                function (e) {
                    elem.removeClass("disable");
                    util.showModalError(successResponse.ErrorMessage);
                });

        }

    }
    //---------------------------------------------------------------------
    function getData(successCallBack, hasErrorCallBack, errorCallBack) {

        util.ajaxCall(params.sa,
            'POST',
            sendData,
            function (successResponse) {

                if (!successResponse.HasError) {
                    successCallBack && successCallBack(successResponse);
                }
                else {
                    hasErrorCallBack && hasErrorCallBack(successResponse.ErrorMessage);
                }

            },
            function (e) {
                errorCallBack && errorCallBack();
            });

    }
    //---------------------------------------------------------------------
    function selectNewPage(num) {

        var totalCount = paginationClass.getTotalRowCount();

        paginationClass.setBackdrop();

        $("#grants_result_table").empty();
        util.addLoading($("#grants_result_table"));

        var _max = num * report_size;
        var _min = _max - report_size;


        var lastPageNumber = Math.ceil(totalCount / report_size);
        if (lastPageNumber == num) {

            if ((num * report_size) != totalCount) {
                var dif = (num * report_size) - totalCount;
                _max = _max - dif;
            }

        }


        var haseValue = true;
        for (var i = _min; i < _max; i++) {
            if (totalData[i] == null) {
                haseValue = false;
                break;
            }
        }


        if (!haseValue) {

            sendData.pageNumber = num;

            getData(function (result) {

                if (result.Result && result.Result.length > 0) {

                    var dataCounter = _min;
                    for (var i = 0; i < result.Result.length; i++) {
                        totalData[dataCounter] = result.Result[i];
                        dataCounter++;
                    }

                    paginationClass.showData(totalData, num);
                    util.goToByScroll($("#grants_result_table"));

                }
            },
                function (errorMessage) { util.setErrorState(errorMessage); },
                function (result) { util.setErrorState("خطایی رخ داده است"); });

        }
        else {
            sendData.pageNumber = num;
            paginationClass.showData(totalData, num);
            util.goToByScroll($("#grants_result_table"));
        }
    }
    //---------------------------------------------------------------------
    function addGrantUser(elem) {

        var clientId = elem.attr("data-id");
        var $content = $("#grantContainer_" + clientId);

        var grantType = $content.find("select.grantType").val();
        var grantText = $content.find("input.grantText").val();
        var hash = $("#addHash-" + clientId + "").val();
        var captcha = $("#txtAddCaptcha-" + clientId + "").val();

        if (grantType == "0") {
            util.showModalError("نوع شناسایی را مشخص نمایید");
            return false;
        }

        if (grantText == "") {
            util.showModalError("شناسه را مشخص نمایید");
            return false;
        }
        if (!captcha) {
            util.showModalError("عبارت تصادفی را وارد نمایید");
            return false;
        }

        var addUserGrantSendData = {
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val(),
            clientId: clientId,
            type: grantType,
            text: grantText,
            hash: hash,
            captcha: captcha
        };

        elem.addClass("disabled");
        util.ajaxCall(params.agu,
            'POST',
            addUserGrantSendData,
            function (successResponse) {
                if (!successResponse.HasError) {

                    $("#grantListContainer_" + clientId).html(createUsersGrant(successResponse.Result, clientId));
                    $content.find("input.grantText").val("");

                    util.showModalSuccess("عملیات با موفقیت انجام شد؛ پس از تایید کد ارسالی توسط شما، لیست بروزرسانی خواهد شد",
                        3000,
                        null);

                }
                else {
                    elem.removeClass("disabled");
                    util.showModalError(successResponse.ErrorMessage);
                    doGetCaptcha($("#addSrcCaptcha-" + clientId + ""), $("#addHash-" + clientId + ""));
                    $("#txtAddCaptcha-" + clientId + "").val("");
                }
            },
            function (e) {
                elem.removeClass("disabled");
                util.showModalError(successResponse.ErrorMessage);
                doGetCaptcha($("#addSrcCaptcha-" + clientId + ""), $("#addHash-" + clientId + ""));
                $("#txtAddCaptcha-" + clientId + "").val("");
            });

        elem.removeClass("disabled");

    }
    //---------------------------------------------------------------------
    function createUsersGrant(data, clientId) {

        var result = "<div class='alert alert-warning-notFound'>دسترسی به کاربر جایگزین داده نشده است.</div>";
        if (data && data.length > 0 && clientId) {

            result = "<div id='userDelegationContentDIV' class='table-responsive'><table class='table table-bordered'>\
                            <thead>\
                                <tr>\
                                    <th class='font-bold'>نام</th>\
                                    <th class='font-bold'>نام خانوادگی</th>\
                                    <th class='font-bold'>نام کاربری</th>\
                                    <th class='font-bold'>حذف</th>\
                                </tr>\
                            </thead>\
                            <tbody>";
            for (var i = 0; i < data.length; i++) {

                var name = " - "
                var family = " - ";
                if (data[i].given_name && data[i].given_name != "") {
                    name = data[i].given_name;
                }

                if (data[i].family_name && data[i].family_name != "") {
                    family = data[i].family_name;
                }

                result += "<tr >\
                                <td>" + name + "</td>\
                                <td>" + family + "</td>\
                                <td>" + data[i].preferred_username + "</td>\
                                <td><a href='javascript:;' class='removeUserGrant' data-username='" + data[i].preferred_username + "' data-clientId='" + clientId + "' ><i class='material-icons font-bold col-red'>close</i></a></td>\
                           </tr>";
            }
            result += "</tbody></table></div>";
        }
        return result;
    }
    //---------------------------------------------------------------------
    function removeDelegation(clientId, identiry) {

        var removeDelegationSendData = {
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val(),
            clientId: clientId,
            identity: identiry
        };

        util.ajaxCall(params.rdpa,
            'POST',
            removeDelegationSendData,
            function (successResponse) {
                if (!successResponse.HasError) {
                    $("#grantListContainer_" + clientId).html(createUsersGrant(successResponse.Result, clientId));
                }
                else {
                    util.showModalError(successResponse.ErrorMessage);
                }
            },
            function (e) {
                util.showModalError("خطایی رخ داده است.");
            });

    }
    //---------------------------------------------------------------------
    function getUserGrants(clientId) {

        var UserGrantsSendData = {
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val(),
            id: clientId,
            pageNumber: 1,
            size: 50
        };

        util.ajaxCall(params.gug,
            'POST',
            UserGrantsSendData,
            function (successResponse) {
                if (!successResponse.HasError) {
                    $("#grantListContainer_" + clientId).html(createUsersGrant(successResponse.Result, clientId));
                }
                else {
                    util.showModalError(successResponse.ErrorMessage);
                }
            },
            function (e) {
                util.showModalError("خطایی رخ داده است.");
            });

    }
    //---------------------------------------------------------------------
    function doGetCaptcha($image, $hash) {
        util.getCaptcha(function (res) {
            var result = res.Result;
            if (result == null || result.hasError) {
                util.showModalError("دریافت کپچا با خطا مواجه شد");
            }
            $image.attr("src", result.CaptchaImage);
            $hash.val(result.key);
        });
    }
    //---------------------------------------------------------------------
    init();
    //---------------------------------------------------------------------
}