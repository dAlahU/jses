function users_editProfile(params) {

    var userProfileImage = null;
    var profileImage_GUID ;

    var birthdateClass = null;
    var validationClass = null;
    //----------------------------------------------------------------
    function init() {
        fillControls();
        initEvent();

        validationClass = new validation({
            container: "#editProfileMainContainer"
        });
        if (params.hasError) {
            $(".signature_resultContainer").html('<div class="alert alert-warning-notFound">خطایی در زمان دریافت لیست امضاء رخ داده است</div>');
        } else {
            if (params.signatureItems && params.signatureItems.length > 0) {
                getSignatuers(params.signatureItems);
            } else {
                $(".signature_resultContainer").html('<div class="alert alert-warning-notFound">موردی یافت نشد</div>');
            }
        }
    }
    //----------------------------------------------------------------
    function initEvent() {

        //---------------
        $(".editBiz_activeControls_links").click(function () {
            enableControls();
        });
        //---------------
        $("#txtNationalCode, #txtCellphone").keydown(function (e) {
            if ($.inArray(e.keyCode, [46, 8, 9, 27, 13, 110, 190]) !== -1 ||
                (e.keyCode === 65 && (e.ctrlKey === true || e.metaKey === true)) ||
                (e.keyCode >= 35 && e.keyCode <= 40)) {
                return;
            }
            if ((e.shiftKey || (e.keyCode < 48 || e.keyCode > 57)) && (e.keyCode < 96 || e.keyCode > 105)) {
                e.preventDefault();
            }
        });
        //---------------
        $("#editUser_btn_EditData").on("click", function () {
            validationClass.check(function () {
                doEditUserProfile();
            });
        });
        //---------------
        $("#refreshCaptcha").click(function () {
            doGetCaptcha();
        });

        $("#ddl_job").on("change", function () {
            $("#txtDesJob").val("");
            var selectedJob = $("#ddl_job option:selected").val();
            if (selectedJob && selectedJob !== "0") {
                $("#desJobContainer").show();
                $("#lbl_required").hide();
                $(".validationMessageContent[for='txtDesJob']").html("");
                $("#txtDesJob").attr("data-valrequired", false);
                checkApplyJobRequiredDescription(selectedJob);
            } else {
                $("#desJobContainer").hide();
                $("#desJobContainer").val("")
                $("#txtDesJob").attr("data-valrequired", false);
            }
        });

        $("a.showAddNewsignatureLink").on("click", function () {
            getLink();
        });
    }
    //--------------------------------------------------------
    function checkApplyJobRequiredDescription(jobCode) {
        if (params.UserProfilejobsThatNeedRequiredDescription.indexOf(jobCode) !== -1) {
            $("#lbl_required").show();
            $("#txtDesJob").attr("data-valrequired", true);
        }
    }
    //----------------------------------------------------------------
    function fillControls() {
        $("#txtDesJob").attr("data-valrequired", false);
        $(".validationMessageContent[for='txtDesJob']").html("");
        $("#lbl_required").hide();
        if (params.defaultData) {

            //-------- gender ----------
            var _genderText = "";
            if (params.defaultData.gender == "WOMAN_GENDER")
                _genderText = "مونث";
            else if (params.defaultData.gender == "MAN_GENDER")
                _genderText = "مذکر";

            $("#showGenderValue").html(_genderText);
            $("#ddl_gender").val(params.defaultData.gender);

            //-------- sheba --------
            if (params.defaultData.sheba) {
                $("#showShebaValue").html("IR" + params.defaultData.sheba);
                $("#txtSheba").val("IR" + params.defaultData.sheba);
            }


            //------- birthdate ---------
            var array_birthdate = [];
            if (params.shamsiBirthDate && params.shamsiBirthDate != 0) {
                // var birthdate = util.getShamsiDate_Timestamp(params.defaultData.birthDate);
                // $("#showBirthdateValue").html(birthdate);
                array_birthdate = params.shamsiBirthDate.split("/");
                //$("#txtBirthdate").val(util.getShamsiDate_Timestamp(params.defaultData.birthDate));
            }
            else {
                $("#showBirthdateValue").html("");
                //$("#txtBirthdate").val("");
            }

            //-------- image ----------
            if (!params.defaultData.profileImage || params.defaultData.profileImage.trim() == "")
                $("#profileImage").attr("src", "/images/defaultUserProfileImage.gif");



            //--------- cellphone ----------
            var cellPhoneValue = "";
            var cellPhoneValidationLink = "";
            if (params.defaultData.cellphone && params.defaultData.cellphone != "") {
                cellPhoneValue = params.defaultData.cellphone;
            }
            if (params.defaultData.cellphoneNumber_unverified && params.defaultData.cellphoneNumber_unverified != "") {
                //cellPhoneValue = params.defaultData.cellphoneNumber_unverified;
                cellPhoneValidationLink = "<a href='" + params.address_sso + params.defaultData.cellphoneNumber_unverified + "&i=" + params.ssoId + "&continue=" + params.validationContinueAddress + "&j=1' class='font-bold col-pink'>'" + params.defaultData.cellphoneNumber_unverified + "' را تایید نمایید!</a>";
            }


            $("#showData_cellPhoneNumber").html(cellPhoneValue);
            $("#txtCellphone").val(cellPhoneValue);
            $("#cellphoneNumberValidationLinkContent").html(cellPhoneValidationLink).css("margin-top", "5px").css("text-align", "left").css("height", "0px");

            //---------national code---------
            var nationalCode = "";
            if (params.defaultData.nationalCode_verified && params.defaultData.nationalCode_verified !== "") {
                nationalCode = params.defaultData.nationalCode_verified;
            } else if (params.defaultData.nationalcode && params.defaultData.nationalcode !== "") {
                nationalCode = params.defaultData.nationalcode;
            }

            $("#showData_nationalCode").html(nationalCode);
            $("#txtNationalCode").val(nationalCode);

            //--------- email ----------
            var emailValue = "";
            var emailValidationLink = "";
            if (params.defaultData.email && params.defaultData.email != "") {
                emailValue = params.defaultData.email;
            }
            if (params.defaultData.email_unverified && params.defaultData.email_unverified != "") {
                //emailValue = params.defaultData.email_unverified;
                emailValidationLink = "<a href='" + params.address_sso + params.defaultData.email_unverified + "&i=" + params.ssoId + "&continue=" + params.validationContinueAddress + "&j=2' class='font-bold col-pink'>'" + params.defaultData.email_unverified + "' را تایید نمایید!</a>";
            }

            $("#showData_email").html(emailValue);
            $("#txtEmail").val(emailValue);
            $("#emailValidationLinkContent").html(emailValidationLink).css("margin-top", "5px").css("text-align", "left");



            //--- birthDate ---
            var _birthdateOption = {
                dayElement: $("#ddl_day"),
                monthElement: $("#ddl_month"),
                yearElement: $("#ddl_year"),
                minYear: 1300,
                maxYear: 1390
            };

            if (array_birthdate.length > 0) {
                _birthdateOption.defaultDay = parseInt(array_birthdate[2]);
                _birthdateOption.defaultMonth = parseInt(array_birthdate[1]);
                _birthdateOption.defaultYear = parseInt(array_birthdate[0]);
            }

            birthdateClass = new BirthDate(_birthdateOption);
            GetJobList(function (jobList) {
                var jobListOption = "";
                var jobSelected = params.defaultData.legalInfo!=null && params.defaultData.legalInfo.customerJob != null;
                if (!jobSelected) {
                    jobListOption += '<option value="0">--انتخاب نمایید--</option>';
                }
                for (var i = 0; i < jobList.length; i++) {
                    if (jobSelected && jobList[i].jobId == params.defaultData.legalInfo.customerJob.jobId) {
                        jobListOption += '<option value="' + jobList[i].jobId + '" selected="selected">' + jobList[i].name + '</option>';
                        checkApplyJobRequiredDescription(jobList[i].jobId);
                    }
                    else
                        jobListOption += '<option value="' + jobList[i].jobId + '">' + jobList[i].name + '</option>';
                }
                if (jobSelected) {
                    $("#desJobContainer").show();
                    $("#txtDesJob").val(params.defaultData.legalInfo.customerJob.jobDescription);
                }
                $("#ddl_job").html(jobListOption);
                $("#ddl_job").selectpicker("refresh");
            });

            GetEducationList(function (educationList) {
                var educationListOption = "";
                var educationSelected = params.defaultData.legalInfo && params.defaultData.legalInfo.customerEducation != null;
                if (!educationSelected) {
                    educationListOption += '<option value="0">--انتخاب نمایید--</option>';
                }
                for (var i = 0; i < educationList.length; i++) {
                    if (educationSelected && educationList[i].educationId == params.defaultData.legalInfo.customerEducation.educationId)
                        educationListOption += '<option value="' + educationList[i].educationId + '" selected="selected">' + educationList[i].name + '</option>';
                    else
                        educationListOption += '<option value="' + educationList[i].educationId + '">' + educationList[i].name + '</option>';
                }
                $("#ddl_education").html(educationListOption);
                $("#ddl_education").selectpicker("refresh");
            });
        }

    }
    //----------------------------------------------------------------
    function enableControls() {

        isActiveForEdit = true;

        if ($("#ddl_gender").hasClass("disabled")) {
            $("#ddl_gender").closest(".editBiz-inputField-container").find("button").addClass("disabled");
        }
        if ($("#ddl_day").hasClass("disabled")) {
            $("#ddl_day").closest(".editBiz-inputField-container").find("button").addClass("disabled");
        }
        if ($("#ddl_month").hasClass("disabled")) {
            $("#ddl_month").closest(".editBiz-inputField-container").find("button").addClass("disabled");
        }
        if ($("#ddl_year").hasClass("disabled")) {
            $("#ddl_year").closest(".editBiz-inputField-container").find("button").addClass("disabled");
        }

        $("span.editbiz-showDataField").each(function () {
            $(this).css("display", "none");
        });

        $(".editBiz-inputField-container").each(function () {
            $(this).css("display", "block");
        });

        $("#editUser_btn_EditData").css("display", "inline-block");
        $("#editUser_btn_activeControls").css("display", "none");

        $("#profileImageHelp").css("display", "block");


        //----------- profile image ------------
        $("#profileImage_CropperContentDIV").append(getImageCropperHTML("userProfileImage"));
        userProfileImage = new CropAvatar($('#profileImage_CropperContentDIV'), "userProfileImage", 1, false, "", function () {

            $('#profileImage_CropperContentDIV').append("<div class='imageCropper_actionContainer'><div class='Imagecropper_loading'></div></div>");
            profileImage_GUID = userProfileImage.cropperImage_File;
            console.log(userProfileImage.cropperImage_File instanceof Blob); // باید true باشه
            console.log(userProfileImage.cropperImage_File instanceof File); // بهتره true باشه
            console.log(typeof userProfileImage.cropperImage_File); // باید object باشه
            console.log(userProfileImage.cropperImage_File.arrayBuffer); // باید تابع باشه
            $("#profileImage_CropperContentDIV div.imageCropper_actionContainer").html("<i class='material-icons cropper_checkIcon'>done</i>");
            //sendImage("userProfileImage", userProfileImage.cropperImage_File,
            //    function (res) {
            //        profileImage_GUID = res;
            //        $("#profileImage_CropperContentDIV div.imageCropper_actionContainer").html("<i class='material-icons cropper_checkIcon'>done</i>");

            //    }, function () {

            //        userProfileImage = null;
            //        profileImage_GUID = "";
            //        $("#profileImage_CropperContentDIV div.avatar-view").empty();
            //        $("#profileImage_CropperContentDIV div.imageCropper_actionContainer").html("<i class='material-icons cropper_closeIcon'>close</i>");

            //    });

        });

        $(".validationMessageContent").css("display", "block");

        $("#editProfileMainContainer .validationMessageContent").each(function () {
            $(this).css("height", "15px");
            $(this).css("padding-top", "10px");
            $(this).css("padding-right", "25px");
        });


        $("#captchaContainer").css("display", "block");
        $("#captchaImageContainer").css("display", "block");
        doGetCaptcha();

    }
    //----------------------------------------------------------------
    function getImageCropperHTML(cropperId) {
        return '<div class="modal fade" id="avatar_modal_' + cropperId + '" aria-hidden="true" aria-labelledby="avatar-modal-label" role="dialog" tabindex="-1" style="z-index:1080 !important;">\
                <div class="modal-dialog modal-lg">\
                    <div class="modal-content">\
                        <form class="avatar-form">\
                            <div class="modal-body">\
                                <div class="avatar-body">\
                                    <div class="avatar-upload" style="display:none;">\
                                        <input type="hidden" class="avatar-src" name="avatar_src" />\
                                        <input type="hidden" class="avatar-data" name="avatar_data" />\
                                        <input type="hidden" class="avatar-src-2" name="avatar_src2" />\
                                        <input type="hidden" class="avatar_HasImage" name="avatar_HasImage" />\
                                        <input type="hidden" class="avatar_EditMode_ChangeImage" name="avatar_EditMode_ChangeImage" />\
                                        تصویر مورد نظر\
                                        <input type="file" class="avatar-input" id="avatarInput_' + cropperId + '" name="avatar_file" accept="image/*" />\
                                    </div>\
                                    <div class="row">\
                                        <div class="col-md-12">\
                                            <div class="avatar-wrapper">\
                                                <div class="imageCropper-loadingContent">\
                                                    <div class="Imagecropper_loading" style="margin:0 auto;"></div>\
                                                    <span>لطفا منتظر باز شدن پنجره انتخاب فایل بمانید ...</span>\
                                                </div>\
                                            </div>\
                                        </div>\
                                    </div>\
                                    <div class="row avatar-btns">\
                                        <div class="col-lg-12 text-left">\
                                            <button type="submit" class="btn btn-primary btn-md avatar-save"><i class="fa fa-check"></i> تایید</button>\
                                            <button type="button" class="btn btn-warning btn-md avatar-close-btn" data-dismiss="modal"><i class="fa fa-close"></i> بستن</button>\
                                        </div>\
                                    </div>\
                                </div>\
                            </div>\
                        </form>\
                    </div>\
                </div>\
            </div>';
    }
    //----------------------------------------------------------------
    function sendImage(name, file, callBack, errorCallBack) {

        var formData = new FormData();
        formData.append("name", name);
        formData.append("file", file);

        util.ajaxCallByFormData(params.address_fu,
            'POST',
            formData,
            false,
            false,
            function (successResponse) {
                if (!successResponse.HasError) {

                    if (!successResponse.HasError) {
                        callBack && callBack(successResponse.Result);
                    } else {
                        util.setErrorState(successResponse.ErrorMessage);
                        errorCallBack && errorCallBack();
                    }
                }
            },
            function () {
                util.setErrorState("خطایی در آپلود فایل رخ داده است، مجدد تلاش نمایید");
                errorCallBack && errorCallBack();
            });

    }
    //----------------------------------------------------------------
    function doEditUserProfile() {

        var name = $("#txtFirstName").val();
        var family = $("#txtLastName").val();
        var tel = $("#txtTel").val();
        var mobile = $("#txtCellphone").val();
        var nationalCode = $("#txtNationalCode").val();
        var email = $("#txtEmail").val();
        //var gender = $("#ddl_gender option:selected").val();
        var sheba = $("#txtSheba").val();
        var birthdate = birthdateClass.getBirthDate();
        //var xC = -1, yC = -1, wC = -1, hC = -1;
        //var defaultProfileImage = $("#DefaultProfileImageAddress").val();
        var nickName = $("#txtNickName").val();
        var captcha = $("#txtCaptcha").val();
        var hash = $("#hash").val();
        var selectedJob = $("#ddl_job option:selected").val();
        var desJob = $("#txtDesJob").val();

        if (!birthdate) {
            birthdate = null;
        }

        var birthState = $("#txtBirthState").val();
        var fatherName = $("#txtFatherName").val();
        var identityNumber = $("#txtIdentificationNumber").val();

        var requiredFields = null;

        try {

            //check if verified fields edited or not
            var check = false;
            if (params.defaultData.cellphone && $("#showData_cellPhoneNumber").text() !== mobile) {
                check = true;
            }
            if (params.defaultData.nationalCode_verified && $("#showData_nationalCode").text() !== nationalCode) {
                check = true;
            }

            if (check) {
                getConfirm("در صورت ویرایش کد ملی، شماره تلفن سطح مالی شما تغییر خواهد کرد آیا از انجام این کار اطمینان دارید؟",
                    function () {
                        submitForEdit();
                    },
                    function () {

                    });
                return false;
            }

            if (params.UserProfilejobsThatNeedRequiredDescription.some(s => s == selectedJob) && desJob == '') {
                throw "توضیحات شغل را وارد نمایید";
            }
            //------------- profile image --------------
            var editMode_logo = $("#avatar_modal_userProfileImage").find(".avatar_EditMode_ChangeImage").val();
            if ((editMode_logo != undefined && editMode_logo == true) || (editMode_logo != undefined && editMode_logo.toLowerCase() === "true")) {
                editMode_logo = true;
                if (userProfileImage.cropperImage_File == null || userProfileImage.cropperImage_File === "undefined") {
                    throw "تصویر پروفایل را انتخاب نمایید";
                }
            }

            if (birthState && birthState !== "") {
                if (!persianRex.text.test(birthState)) {
                    throw "محل تولد را صحیح وارد نمایید";
                }
            }

            if (fatherName && fatherName !== "") {
                if (!persianRex.text.test(fatherName)) {
                    throw "نام پدر را صحیح وارد نمایید";
                }
            }
            requiredFields = util.getURLParam("requiredField");
            if (requiredFields && !Array.isArray(requiredFields)) {
                requiredFields = [requiredFields];
            }
            if (requiredFields && requiredFields.length > 0) {

                for (var i = 0; i < requiredFields.length; i++) {

                    if (requiredFields[i].toLowerCase() === "nationalcode") {
                        if (!nationalCode || nationalCode === "") {
                            throw "کدملی را وارد نمایید";
                        }
                    }

                    else if (requiredFields[i].toLowerCase() === "nickname") {
                        if (!nickName || nickName === "") {
                            throw "نام مستعار را وارد نمایید";
                        }
                    }

                    else if (requiredFields[i].toLowerCase() === "tel") {
                        if (!tel || tel === "") {
                            throw "تلفن ثابت را وارد نمایید";
                        }
                    }

                    else if (requiredFields[i].toLowerCase() === "cellphone") {
                        if (!mobile || mobile === "") {
                            throw "تلفن همراه را وارد نمایید";
                        }
                    }

                    else if (requiredFields[i].toLowerCase() === "email") {
                        if (!email || email === "") {
                            throw "ایمیل را وارد نمایید";
                        }
                    }

                    else if (requiredFields[i].toLowerCase() === "sheba") {
                        if (!sheba || sheba === "") {
                            throw "شبا را وارد نمایید";
                        }
                    }
                    else if (requiredFields[i].toLowerCase() === "firstname") {
                        if (!name || name === "") {
                            throw "نام را وارد نمایید";
                        }
                    }

                    else if (requiredFields[i].toLowerCase() === "lastname") {
                        if (!family || family === "") {
                            throw "نام خانوادگی را وارد نمایید";
                        }
                    }
                    else if (requiredFields[i].toLowerCase() === "birthdate") {
                        if (!birthdate || birthdate === "") {
                            throw "تاریخ تولد را وارد نمایید";
                        }
                    }
                    else if (requiredFields[i].toLowerCase() === "birthstate") {
                        if (!birthState || birthState === "") {
                            throw "محل تولد را وارد نمایید";
                        }
                    }
                    else if (requiredFields[i].toLowerCase() === "fathername") {
                        if (!fatherName || fatherName === "") {
                            throw "نام پدر را وارد نمایید";
                        }
                    }
                    else if (requiredFields[i].toLowerCase() === "identificationnumber") {
                        if (!identityNumber || identityNumber === "") {
                            throw "شماره شناسنامه را وارد نمایید";
                        }
                    }

                }

            }

            if (!captcha) {
                throw "متن عبارت تصادفی را وارد نمایید";
            }

            if (!hash) {
                throw "خطایی در بررسی متن عبارت رخ داده است!";
            }

        } catch (e) {
            util.setErrorState(e);
            return false;
        }

        submitForEdit();

    }
    //----------------------------------------------------------------
    function submitForEdit() {
        var name = $("#txtFirstName").val();
        var family = $("#txtLastName").val();
        var tel = $("#txtTel").val();
        var mobile = $("#txtCellphone").val();
        var nationalCode = $("#txtNationalCode").val();
        var email = $("#txtEmail").val();
        var gender = $("#ddl_gender option:selected").val();
        var sheba = $("#txtSheba").val();
        var birthdate = birthdateClass.getBirthDate();
        var xC = -1, yC = -1, wC = -1, hC = -1;
        var defaultProfileImage = $("#DefaultProfileImageAddress").val();
        var nickName = $("#txtNickName").val();
        var captcha = $("#txtCaptcha").val();
        var hash = $("#hash").val();
        var selectedEdu = $("#ddl_education option:selected").val();
        var selectedJob = $("#ddl_job option:selected").val();
        var desJob = $("#txtDesJob").val();
        if (!birthdate) {
            birthdate = null;
        }

        var birthState = $("#txtBirthState").val();
        var fatherName = $("#txtFatherName").val();
        var identityNumber = $("#txtIdentificationNumber").val();
        var editMode_logo = $("#avatar_modal_userProfileImage").find(".avatar_EditMode_ChangeImage").val();

        var requiredFields = null;

        if (editMode_logo) {
            var profileImageObject = JSON.parse($("#avatar_modal_userProfileImage").find(".avatar-data").val());
            xC = profileImageObject.x;
            yC = profileImageObject.y;
            wC = profileImageObject.width;
            hC = profileImageObject.height;
        }


        var formData = new FormData();

        formData.append("profileImage", profileImage_GUID);
        formData.append("firstName", name);
        formData.append("lastName", family);
        formData.append("email", email);
        formData.append("phoneNumber", tel);
        formData.append("nationalCode", nationalCode);
        formData.append("birthDate", birthdate);
        formData.append("sheba", sheba);
        formData.append("cellphoneNumber", mobile);
        formData.append("nickName", nickName);
        formData.append("xC", xC);
        formData.append("yC", yC);
        formData.append("wC", wC);
        formData.append("hC", hC);
        formData.append("defaultProfileImage", defaultProfileImage);
        formData.append("birthState", birthState);
        formData.append("fathername", fatherName);
        formData.append("identityNumber", identityNumber);
        formData.append("captcha", captcha);
        formData.append("hash", hash);
        formData.append("__RequestVerificationToken", $('input[name="__RequestVerificationToken"]').val());
        if (gender !== "0") {
            formData.append("gender", gender);
        }
        if (params.showParamsData && params.showParamsData.length > 0) {
            formData.append("editedFields", params.showParamsData);
        }
 
        if (selectedEdu && selectedEdu != 0) {
            formData.append("educationId", selectedEdu);
        }
        if (selectedJob && selectedJob != 0) {
            formData.append("jobId", selectedJob);
        }
        formData.append("jobDescription", desJob);

        requiredFields = util.getURLParam("requiredField");
        if (requiredFields !== null && requiredFields.length > 0) {
            if (!Array.isArray(requiredFields)) {
                requiredFields = [requiredFields];
            }
            var lower = requiredFields.map(c => c.toLowerCase());
            formData.append("requiredFields", JSON.stringify(lower));
        }

        $("#editUser_btn_EditData").addClass("disabled");

        UserProfileIsLock = true;

        util.ajaxCallByFormData(params.address_sa,
            'POST',
            formData,
            false,
            false,
            function (result) {
                if (!result.HasError) {

                    util.showModalSuccess("عملیات ویرایش با موفقیت انجام شد",
                        2000,
                        function () {
                            if (result.Result) {
                                util.setUserInfoToCookie(result.Result);
                            }
                            if (params.redirectUri && params.redirectUri != "") {
                                location.href = params.redirectUri;
                            } else {
                                location.reload();
                            }
                        });

                }
                else {
                    util.showModalError(result.ErrorMessage);
                    $("#editUser_btn_EditData").removeClass("disabled");
                    UserProfileIsLock = false;
                    doGetCaptcha();
                }
            }
            , function () {
                util.showModalError("خطایی رخ داده است!!!!");
                $("#editUser_btn_EditData").removeClass("disabled");
                UserProfileIsLock = false;
                doGetCaptcha();
            });
    }
    //----------------------------------------------------------------
    function GetEducationList(successCallBack) {
        util.ajaxCall(params.GetEducationListAddress,
            "POST",
            {
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {
                if (!successResponse.HasError) {
                    successCallBack && successCallBack(successResponse.Result);
                }
                else {
                    util.showModalError("بارگذاری لیست مدارک تحصیلی با خطا مواجه شد");
                }
            },
            function () {
                util.showModalError("بارگذاری لیست مدارک تحصیلی با خطا مواجه شد");
            });
    }
    //----------------------------------------------------------------
    function GetJobList(successCallBack) {
        util.ajaxCall(params.GetJobListAddress,
            "POST",
            {
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {
                if (!successResponse.HasError) {
                    successCallBack && successCallBack(successResponse.Result);
                }
                else {
                    util.showModalError("بارگذاری لیست شغل با خطا مواجه شد");
                }
            },
            function () {
                util.showModalError("بارگذاری لیست شغل با خطا مواجه شد");
            });
    }
    //----------------------------------------------------------------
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
    //----------------------------------------------------------------
    function getLink() {

        $(".showAddNewsignatureLink").addClass("disable")
        util.ajaxCall(params.getSignatureLinkAddress,
            'POST',
            {
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {
                if (!successResponse.HasError) {
                    window.location.href = successResponse.Result;
                } else {
                    $(".showAddNewsignatureLink").removeClass("disable");
                    util.setErrorState(successResponse.ErrorMessage);
                }
            }, function (e) {
                $(".showAddNewsignatureLink").removeClass("disable");
                util.setErrorState("خطایی رخ داده است!!");
            });
    }
    //----------------------------------------------------------------
    function getSignatuers(signatureItems) {

        var res = '<table class="table table-bordered table-striped dataTable no-more-tables">\
                                        <thead>\
                                            <tr>\
                                                <th style="width:5%;">#</th>\
                                                <th style="width:15%">تاریخ ثبت</th>\
                                                <th style="width:30%">وضعیت</th>\
                                                <th style="width:20%">توضیحات</th>\
                                                <th style="width:30%">نمایش امضا</th>\
                                            </tr>\
                                        </thead>\
                                        <tbody>';
        for (var i = 0; i < signatureItems.length; i++) {
            var shamsiInsertTime = "-";
            var description = "-";
            if (signatureItems[i].shamsiInsetTime && signatureItems[i].shamsiInsetTime != undefined) {
                shamsiInsertTime = signatureItems[i].shamsiInsetTime;
            }
            if (signatureItems[i].description && signatureItems[i].description != undefined) {
                description = signatureItems[i].description;
            }
            var img = "-";
            if (signatureItems[i].image) {
                img = '<img class="signatureImage" src="' + signatureItems[i].image + '" />';
            }
            res += '<tr>\
                                        <td>'+ signatureItems[i].index + '</td>\
                                        <td><bdi>'+ shamsiInsertTime + '</bdi></td>\
                                        <td>'+ getStatusSignature(signatureItems[i].status) + '</td>\
                                        <td>'+ description + '</td>\
                                        <td>'+ img + '</td>\
                                    </tr>'
        }
        res += '</tbody>\
                                    </table>'

        $(".signature_resultContainer").html(res);
    }

    //----------------------------------------------------------------
    function getStatusSignature(status) {
        var text = "-";
        switch (status) {
            case "STATUS_USER_AWAIT":
                text = "در انتظار امضاء کاربر";
                break;
            case "STATUS_VERIFIED":
                text = "امضاء تایید شده";
                break;
            case "STATUS_USER_REVOKED":
                text = "در انتظار بازگشت کاربر";
                break;

        }
        return text;
    }
    //----------------------------------------------------------------
    init();
    //----------------------------------------------------------------
}