function users_Transactions(params) {

    var report_size = 10;
    var sendData;
    var totalData;
    var paginationClass;
    var numericClass = null;
    var allDataPagination = [];
    var showPrintPageClone;

    var dateRangeClass = null;
    var priceRangeClass = null;
    var hidePrintInMobile = "";
    //-----------------------------------------------------------------------
    function init() {

        if (params.defaultData.ServiceResult) {
            if (!params.defaultData.ServiceResult.HasError) {
                totalData = params.defaultData.ServiceResult.Result;
                sendData = {
                    size: report_size,
                    pageNumber: 1,
                    __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
                };

                callDataPagination(params.defaultData.ServiceResult.Count, true);
            }
            else {
                util.showModalError(params.defaultData.ServiceResult.ErrorMessage);
            }
        }

        //----- show credit ------
        numericClass = new NumericalInput();
        var resultCredit = "";
        var creditText = "موجودی ندارید.";

        if (params.amount) {
            creditText = "<b style='font-size: 16px;'>" + util.tokenizeRialCurrency(params.amount.amount) + " " + params.amount.currencySrv.name + "</b>";
            if (params.amount.amount && params.amount.amount != "0") {
                creditText += "<span class='text-small creditInToman hidden-xs hidden-sm'> (" + numericClass.getPersianNumber(params.amount.amount, "toman") + ")</span>";
            }
        }

        creditText = "موجودی قابل برداشت : " + creditText;

        var creditBlock = "-";

        if (params.blockAmount && params.blockAmount.amount && params.blockAmount.amount != "0") {
            creditBlock = "<b style='font-size: 16px;'>" + util.tokenizeRialCurrency(params.blockAmount.amount) + " " + params.amount.currencySrv.name + "</b>";
            if (params.blockAmount.amount) {
                creditBlock += "<span class='text-small creditInToman hidden-xs hidden-sm'> (" + numericClass.getPersianNumber(params.blockAmount.amount, "toman") + ")</span>";
            }
        }
        if (creditBlock != "-") {
            creditBlock = "مبلغ مسدود شده : " + creditBlock;
            resultCredit = "<ul>\
                                <li>"+ creditText + "</li>\
                                <li>"+ creditBlock + "\
                                </li>\
                            </ul>";
        } else {
            resultCredit = creditText;
        }

        $("div.creditContainer").html(resultCredit);

        if (util.isMobileDevice() === true) {
            hidePrintInMobile = "style='display: none;'";
        }
        initEvent();
    }
    //-----------------------------------------------------------------------
    function initEvent() {

        //--------------------
        dateRangeClass = new rangeDatePicker({
            mainInput: $("#txt_rangeDates"),
            containerId: "transactionRangeDatePicker",
            prefixText: "transaction",
            fromDateDefaultValue: util.getCurrentShamsiDate(),
            toDateDefaultValue: util.getCurrentShamsiDate()
        });
        //--------------------
        priceRangeClass = new rangePricePicker({
            mainInput: $("#txt_rangePrices"),
            containerId: "transactionRangePricePicker",
            prefixText: "transactionAmount",
            inputFromPriceTabIndex: 5,
            inputToPriceTabIndex: 6
        });
        //--------------------
        $("a.getAccountTransaction").click(function () {
            preparedData(false, function () {
                doSubmitReport();
            });
        });
        //--------------------
        $("#removeFiltering").on("click", function () {
            util.removeFiltering("transactionsSearchContent");
            dateRangeClass.clear();
            priceRangeClass.clear();
        });
        //--------------------
        $("div.accountBill_resultContainer").on("click", "a.accountBill_result_table_pagination_showDetail", function () {
            var documentId = $(this).closest("tr").attr("data-id");
            if ($(this).hasClass("pagination_detail_open")) {
                $("div.transaction_showDetail").html("<div class='transactionContainer' data-id='" + documentId + "'>\
                                                          <div class='pagination_contentLoading'><i class='fa fa-spinner fa-spin'></i> لطفا منتظر بمانید ...</div>\
                                                      </div>");
                transactionCondition(documentId);
            }
        });
        //--------------------
        $("div.accountBill_resultContainer").on("click", "a.printInfo", function () {

            document.getElementById('showPrintPage').innerHTML = showPrintPageClone;
            window.print();
            document.getElementById('showPrintPage').innerHTML = "";
        });
        $(".expo-excel").on("click", function () {
            preparedData(true, function () {
                callserviceGetExcel();
            });
        });
    }
    //-----------------------------------------------------------------------
    function doSubmitReport() {

        $("a.getAccountTransaction").addClass("disabled");

        getData(
            function (result) {

                totalData = result.Result;
                callDataPagination(result.Count, false);
                $("a.getAccountTransaction").removeClass("disabled");

            },
            function (errorMessage) {
                util.showModalError(errorMessage);
                $("a.getAccountTransaction").removeClass("disabled");
            },
            function () {
                util.showModalError("خطایی رخ داده است");
                $("a.getAccountTransaction").removeClass("disabled");
            });

    }
    //-----------------------------------------------------------------------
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
    //-----------------------------------------------------------------------
    function callDataPagination(count, isFirst) {
        var counter = 1;
        paginationClass = null;
        paginationClass = new DataPagination({

            data: totalData,
            paginationTotalRow: count,
            paginationSize: report_size,
            pageNumber: 1,
            paginationContainer: $("#accountBill_result_pagination"),
            tableContainer: $("#accountBill_result_table"),
            alert_resultNotFound: "موردی یافت نشد",
            showDetail: true,
            currencyFiledName: "currency",
            showDetailClass: "transaction_showDetail",
            showAlertInFirstCall_resultNotFound: false,
            mapping: [
                { fieldName: "issuanceDate", fieldText: "تاریخ", fieldType: "timestamp", isMain: true, width: 15 },
                { fieldName: "documentId", fieldText: "# سند", isMain: true, width: 5 },
                {
                    fieldName: "invoiceId", fieldText: "# فاکتور", fieldType: "function", isMain: true, width: 5, fieldMap: function (data) {
                        if (data.invoiceId && data.invoiceId != 0) {
                            return data.invoiceId;
                        }
                        return "-";
                    }
                },
                {
                    fieldName: "amount", fieldText: "مبلغ", fieldType: "function", isMain: true, useCurrency: true, width: 10, fieldMap: function (data) {
                        if (data.debtor)
                            return "<span style='color:green;'>" + util.tokenizeRialCurrency(data.amount) + "+</span>";
                        else
                            return "<span style='color:red;'>" + util.tokenizeRialCurrency(data.amount) + "-</span>";
                    }
                },
                { fieldName: "afterTxAmount", fieldText: "مانده", fieldType: "amount", isMain: true, useCurrency: true, width: 10 },
                { fieldName: "description", fieldText: "توضیحات", isMain: true, width: 30 },
                {
                    fieldName: "entityType", fieldText: "نوع تراکنش", fieldType: "function", isMain: true, width: 15, fieldMap: function (data) {

                        var result;
                        switch (data.entityType) {
                            case "Invoice":
                                result = "خرید";
                                break;
                            case "BlockInfo":
                                result = "مسدودی";
                                break;
                            case "Commission":
                                result = "کارمزد";
                                break;
                            case "TransferToMe":
                                result = "انتقال بین حساب های کاربر";
                                break;
                            case "CreditInvoice":
                                result = "افزایش اعتبار";
                                break;
                            case "TransferToUser":
                                result = "انتقال اعتبار کاربر به کاربر";
                                break;
                            case "SettlementRequest":
                                result = "درخواست تسویه";
                                break;
                            case "TransferToContact":
                                result = "تفویض اعتبار به مخاطب";
                                break;
                            case "TransferToFollower":
                                result = "انتقال اعتبار به مشتری";
                                break;
                            case "DelegationRuleUsage":
                                result = "انتقال اعتبار به وسیله تفویض اعتبار";
                                break;
                            case "Cheque":
                                result = "چک";
                                break;
                            default:
                                result = "-";
                        }
                        return "<span>" + result + "</span>";
                    }
                },
                {
                    fieldName: "1", fieldText: "جزئیات", fieldType: "function", width: 5, fieldMap: function (data) {

                        allDataPagination[counter] = data;
                        counter++;

                        return "";
                    }
                }
            ],

            rowIdentifier: "documentId",
            selectPage: function (num) {
                selectNewPage(num);
            },
            isFirst: isFirst,
            //---- select page count option ----
            dynamicCount: true,
            dynamicCountList: [10, 20, 50],
            dynamicCountId: "ddl_transactionPaginationChangePageSize",
            dynamicCountDefaultValue: report_size,
            dynamicCountCallback: function (count) {
                report_size = count;
                sendData.size = count;
                sendData.pageNumber = 1;
                util.showBackdrop();
                getData(
                    function (result) {
                        totalData = null;
                        totalData = result.Result;
                        callDataPagination(result.Count, false, sendData.pageNumber);
                        util.hideBackdrop();
                    },
                    function (errorMessage) {
                        util.setErrorState(errorMessage);
                        util.hideBackdrop();
                    },
                    function () {
                        util.setErrorState("خطایی رخ داده است");
                        util.hideBackdrop();
                    }
                );
            }

        });
    }
    //-----------------------------------------------------------------------
    function selectNewPage(num) {

        var totalCount = paginationClass.getTotalRowCount();

        paginationClass.setBackdrop();

        $("#accountBill_result_table").empty();
        util.addLoading($("#accountBill_result_table"));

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
                    util.goToByScroll($("#accountBill_result_table"));

                }
            },
                function (errorMessage) { util.showModalError(errorMessage); },
                function (result) { util.showModalError("خطایی رخ داده است"); });

        }
        else {
            sendData.pageNumber = num;
            paginationClass.showData(totalData, num);
            util.goToByScroll($("#accountBill_result_table"));
        }
    }
    //-----------------------------------------------------------------------
    function getSettlementInfo(totalData) {

        util.ajaxCall(params.getSettlementInfoAddress,
            'POST',
            {
                id: totalData.entityId,
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {

                if (!successResponse.HasError) {

                    createUserSettlementInfo(successResponse.Result, totalData);
                }
                else {
                    $("div.transaction_showDetail").html("<div class='alert alert-warning-notFound'>" + successResponse.ErrorMessage + "</div>");
                    util.showModalError(successResponse.ErrorMessage);
                }

            },
            function (e) {
                util.showModalError("خطایی رخ داده است!!");
            });
    }
    //-----------------------------------------------------------------------
    function getInvoiceInfo(totalData) {
        util.ajaxCall(params.GetInvoiceInfoAddress,
            "POST",
            {
                id: totalData.entityId,
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {

                if (!successResponse.HasError) {
                    createInvoiceInfo(successResponse.Result, totalData);
                } else {
                    $("div.transaction_showDetail").html("<div class='alert alert-warning-notFound'>" + successResponse.ErrorMessage + "</div>");

                    util.showModalError(successResponse.ErrorMessage);
                }

            }, function (e) {
                util.showModalError("خطایی رخ داده است!!");
            });
    }
    //-----------------------------------------------------------------------
    function getTransferFromOwnAccountsInfo(totalData) {
        util.ajaxCall(params.getTransferFromOwnAccountsInfoAddress,
            "POST",
            {
                entityId: totalData.entityId,
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {

                if (!successResponse.HasError) {
                    createTransferFromOwnAccountsInfo(successResponse.Result, totalData);
                } else {
                    $("div.transaction_showDetail").html("<div class='alert alert-warning-notFound'>" + successResponse.ErrorMessage + "</div>");
                    util.showModalError(successResponse.ErrorMessage);
                }

            }, function (e) {
                util.showModalError("خطایی رخ داده است!!");
            });
    }
    //-----------------------------------------------------------------------
    function getCreditInvoiceInfo(totalData) {
        util.ajaxCall(params.getCreditInvoiceInfoAddress,
            "POST",
            {
                entityId: totalData.entityId,
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {

                if (!successResponse.HasError) {
                    createCreditInvoiceInfo(successResponse.Result, totalData);
                } else {
                    $("div.transaction_showDetail").html("<div class='alert alert-warning-notFound'>" + successResponse.ErrorMessage + "</div>");
                    util.showModalError(successResponse.ErrorMessage);
                }

            }, function (e) {
                util.showModalError("خطایی رخ داده است!!");
            });
    }
    //=======================================================================
    function createUserSettlementInfo(data, totalData) {

        var res = "";

        var name = "-";
        if (data.CustomerProfileSrv.firstName) {
            name = data.CustomerProfileSrv.firstName;
        }

        if (data.CustomerProfileSrv.lastName) {
            name += " " + data.CustomerProfileSrv.lastName;
        }

        var nationalCode = "-";
        if (data.CustomerProfileSrv.nationalCode_verified) {
            nationalCode = data.CustomerProfileSrv.nationalCode_verified;
        } else if (data.CustomerProfileSrv.nationalCode) {
            nationalCode = data.CustomerProfileSrv.nationalCode;
        }

        var wallet = "-";
        if (data.wallet) {
            wallet = data.wallet;
        }

        var depositAccount = '-';
        if (data.firstName) {

            depositAccount = data.firstName + " ";
        }
        if (data.lastName) {

            depositAccount += data.lastName;
        }

        var tool = '-';
        if (data.ToolCode && data.ToolId) {
            switch (data.ToolCode) {
                case "SETTLEMENT_TOOL_CARD":
                    tool = "کارت - " + data.ToolId;
                    break;

                case "SETTLEMENT_TOOL_SATNA":
                    tool = "ساتنا - IR" + data.ToolId;
                    break;
                case "SETTLEMENT_TOOL_PAYA":
                    tool = "پایا - IR" + data.ToolId;
                    break;
            }
        }

        var cellPhoneNumber = '-';
        if (data.CustomerProfileSrv.cellphoneNumber) {
            cellPhoneNumber = data.CustomerProfileSrv.cellphoneNumber;
        } else if (data.CustomerProfileSrv.cellphoneNumber_unverified) {
            cellPhoneNumber = data.cellphoneNumber_unverified;
        }

        var sheba = '-';
        if (data.CustomerProfileSrv.sheba) {
            sheba = "IR" + data.CustomerProfileSrv.sheba;
        }

        var referenceId = '-';
        if (data.referenceId) {
            referenceId = data.referenceId;
        }

        var requestDate = '-';
        if (data.RequestDate) {
            requestDate = util.getShamsiDateTime_Timestamp(data.RequestDate);
        }

        var amount = "-";
        if (data.Amount) {
            amount = util.tokenizeRialCurrency(data.Amount);
        }

        var documentId = "-";
        if (totalData.documentId) {
            documentId = totalData.documentId;
        }

        var status = '-';
        if (data.Status) {
            switch (data.Status) {
                case "SETTLEMENT_WAITING_CARDTOCARD_POOL":
                    status = "در صف کارت به کارت";
                    break;
                case "SETTLEMENT_SENT":
                    status = "ارسال شده برای تسویه ";
                    break;
                case "SETTLEMENT_DONE":
                    status = "تسویه شده";
                    break;
                case "SETTLEMENT_REQUESTED":
                    status = "درخواست داده شده";
                    break;
                case "SETTLEMENT_EXCEPTION_IN_SENDING":
                    status = "خطا در عملیات بین بانکی";
                    break;
                case "SETTLEMENT_CANCELED":
                    status = "انصراف داده شده از طرف کاربر";
                    break;
                case "SETTLEMENT_REJECTED":
                    status = "رد شده توسط مدیر سیستم";
                    break;
                case "SETTLEMENT_CASH_WITHDRAWAL":
                    status = "برداشت نقدی";
                    break;
                case "SETTLEMENT_CONFIRMING":
                    status = "در حال تایید";
                    break;
                case "SETTLEMENT_WAIT_FOR_SENDING":
                    status = "در انتظار ارسال";
                    break;
            }
        }

        var uniqueId = "-";
        if (data.uniqueId) {
            uniqueId = data.uniqueId;
        }

        var financialLevelName = "-";
        if (data.CustomerProfileSrv.financialLevelSrv.levelName) {
            financialLevelName = data.CustomerProfileSrv.financialLevelSrv.levelName;
        }

        var settleDate = '-';
        if (data.SettleDate) {
            settleDate = util.getShamsiDateTime_Timestamp(data.SettleDate);
        }

        var sendToBankDate = "-";
        if (data.sendToBankDate) {
            sendToBankDate = util.getShamsiDateTime_Timestamp(data.sendToBankDate);
        }

        var description = "-";
        if (data.description) {
            description = data.description;
        }

        var detailText = "<div class='row header-print m-t-25' style='display:none;'>\
                          <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail' src='/images/pod-logo.png'/></div>\
                          <div  class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                 <h5>گزارش درخواست تسویه</h5>\
                          </div>\
                          <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail left-logo-print' src='/images/pasargad.png'/></div>\
                       </div>\
                      <div class='m-t-40'>\
                            <h5 class='col-md-6 col-sm-6 col-xs-6 m-b-20'>مشخصات کاربر</h5>\
                            <span class='col-md-6 col-sm-6 col-xs-6  text-left'><a href='javascript:;' class='printInfo' "+ hidePrintInMobile + " ><i class='material-icons' title='چاپ'>print</i></a></span>\
                         </div>\
                         <div class='m-b-40' style='line-height: 30px;'>\
                            <table class='table table-bordered pagination_detail_table'>\
                                <tr>\
                                    <td style='width:50%;'><b>نام : </b>"+ name + "</td>\
                                    <td><b>کد ملی : </b>"+ nationalCode + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>شماره موبایل : </b>"+ cellPhoneNumber + "</td>\
                                    <td><b>سطح مالی : </b>"+ financialLevelName + "</td>\
                                </tr>\
                                <tr>\
                                    <td colspan='2'><b>شماره شبا : </b>"+ sheba + "</td>\
                                </tr>\
                            </table>\
                           </div>\
                            <h5 class='col-md-12 m-b-20'>جزئیات تسویه</h5>\
                            <table class='table table-bordered pagination_detail_table'>\
                                <tr>\
                                    <td style='width:50%;'><b>سند : </b>"+ documentId + "</td>\
                                    <td><b>برداشت - ریال : </b>"+ amount + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>ابزار تسویه : </b>"+ tool + "</td>\
                                    <td><b>حساب واریزی : </b>"+ depositAccount + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>شناسه یکتا  : </b>"+ uniqueId + "</td>\
                                    <td><b>حساب مبدا  : </b>"+ wallet + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>شماره ارجاع : </b>"+ referenceId + "</td>\
                                    <td><b>تاریخ درخواست تسویه : </b>"+ requestDate + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>وضعیت درخواست : </b>"+ status + "</td>\
                                    <td><b>تاریخ ارسال به بانک : </b>"+ sendToBankDate + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>توضیحات : </b>"+ description + "</td>\
                                    <td><b>تاریخ تسویه : </b>"+ settleDate + "</td>\
                                </tr>\
                            </table>";


        res = detailText + res;
        showPrintPageClone = res;


        $(".transaction_showDetail").html(res);
    }
    //-----------------------------------------------------------------------
    function createInvoiceInfo(data, totalData) {

        var _res = "";

        if (data) {
            if (data.invoiceItemSrvs && data.invoiceItemSrvs.length > 0) {

                var _userName = "";
                if (data.userSrv) {
                    if (data.userSrv.name)
                        _userName += data.userSrv.name;
                    if (data.userSrv.id)
                        _userName += " - " + data.userSrv.id;
                }

                var _userAddress = "";
                if (data.addressSrv) {
                    if (data.addressSrv.simpleAddress) {
                        _userAddress += data.addressSrv.simpleAddress;
                    }
                    if (data.addressSrv.postalcode) {
                        _userAddress += " - " + data.addressSrv.postalcode;
                    }

                    if (_userAddress != "") {
                        _userAddress = "<i class='material-icons md-18' style='margin-left:5px'>person_pin_circle</i>" + _userAddress;
                    }
                }

                var _desc = "-";
                if (data.description != null && data.description != "null") {
                    _desc = data.description;
                }

                var _uniqueNumber = "-";
                if (data.uniqueNumber) {
                    _uniqueNumber = data.uniqueNumber;
                }

                var _transactionReferenceId = "-";
                if (data.transactionReferenceId) {
                    _transactionReferenceId = data.transactionReferenceId;
                }

                var billNumber = "-";
                if (data.billNumber) {
                    billNumber = data.billNumber;
                }

                _res += "<div class='row header-print m-t-25' style='display:none;'>\
                          <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail' src='/images/pod-logo.png'/></div>\
                          <div  class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                 <h5>گزارش خرید</h5>\
                          </div>\
                          <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail left-logo-print' src='/images/pasargad.png'/></div>\
                       </div>\
                       <div class='m-t-40'>\
                                <h5 class='col-md-6 col-sm-6 col-xs-6 m-b-20'>مشخصات خرید</h5>\
                            <span class='col-md-6 col-sm-6 col-xs-6  text-left'><a href='javascript:;' class='printInfo' "+ hidePrintInMobile + "><i class='material-icons' title='چاپ'>print</i></a></span>\
                          </div>\
                          <div class='m-b-40' style='line-height: 30px;'>\
                            <table class='table table-bordered pagination_detail_table'>\
                                <tr>\
                                    <td style='width:50%;'><b>فروشنده : </b>"+ data.business.name + " - " + data.business.id + "</td>\
                                    <td><b>خریدار : </b>"+ _userName + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>صنف : </b>"+ data.guildSrv.name + "</td>\
                                    <td><b>شماره قبض : </b>"+ billNumber + "</td>\
                                </tr>\
                                <tr>\
                                    <td><b>شماره سند : </b>"+ totalData.documentId + "</td>\
                                    <td><b>شماره فاکتور : </b>"+ totalData.invoiceId + "</td>\
                                </tr>\
                            </table>\
                          </div>\
                          <h5 class='col-md-12 m-b-20' >جزئیات خرید</h5>";
                _res += "<table class='table table-bordered pagination_detail_table'>\
                                       <tr>\
                                            <td style='width:10%;'><b>#</b></td>\
                                            <td style='width:50%;'><b>شرح</b></td>\
                                            <td style='width:10%;'><b>فی - ريال</b></td>\
                                            <td style='width:10%;'><b>تعداد</b></td>\
                                            <td style='width:10%;'><b>تخفیف - ريال</b></td>\
                                            <td style='width:10%;'><b>جمع - ريال</b></td>\
                                        </tr>";


                for (var i = 0; i < data.invoiceItemSrvs.length; i++) {

                    var rowTotal = parseFloat(data.invoiceItemSrvs[i].quantity * data.invoiceItemSrvs[i].amount);



                    var voucherAmountPerItem = 0;
                    if (data.invoiceItemSrvs[i].discount) {
                        voucherAmountPerItem = data.invoiceItemSrvs[i].discount;
                    }

                    rowTotal = rowTotal - voucherAmountPerItem;

                    _res += "<tr>\
                                                <td>"+ (i + 1) + "</td>\
                                                <td>" + data.invoiceItemSrvs[i].description + "</td>\
                                                <td>" + util.tokenizeRialCurrency(data.invoiceItemSrvs[i].amount) + "</td>\
                                                <td>" + util.tokenizeRialCurrency(data.invoiceItemSrvs[i].quantity) + "</td>\
                                                <td>" + util.tokenizeRialCurrency(voucherAmountPerItem) + "</td>\
                                                <td>" + util.tokenizeRialCurrency(rowTotal) + "</td>\
                                             </tr>";
                }

                _res += "<tr><td colspan='5' class='text-left'><b>مالیات (ريال)</b></td><td>" + util.tokenizeRialCurrency(data.vat) + "</td></tr>";
                _res += "<tr><td colspan='5' class='text-left'><b>جمع کل (ريال)</b></td><td>" + util.tokenizeRialCurrency((data.payableAmount)) + "</td></tr>";
                _res += "<tr><td colspan='5' class='text-left'><b>پرداخت با اعتبار (ريال)</b></td><td>" + util.tokenizeRialCurrency((data.delegationAmount)) + "</td></tr>";
                _res += "<tr><td><b>توضیحات</b></td><td colspan='5'>" + _desc + "</td></tr>";





                _res += "<tr>\
                                                        <td colspan='6'>\
                                                            <div class='row'>\
                                                                <div class='col-lg-6'>\
                                                                    <div><b>شناسه یکتا : </b>" + _uniqueNumber + "</div>\
                                                                </div>\
                                                                <div class='col-lg-6'>\
                                                                    <div><b>شماره پیگیری بانک : </b>" + _transactionReferenceId + "</div>\
                                                                </div>\
                                                            </div>\
                                                        </td>\
                                                    </tr>";
                _res += "</table>";

                showPrintPageClone = _res;
                $(".transaction_showDetail").html(_res);

            }
        }
        return "-";
    }
    //-----------------------------------------------------------------------
    function createTransferFromOwnAccountsInfo(data, totalData) {
        var res = '';

        var documentId = "-";
        if (totalData.documentId) {
            documentId = totalData.documentId;
        }

        var date = "-";
        if (data.date) {
            date = util.getShamsiDateTime_Timestamp(data.date);
        }

        var amount = "-";
        var sourceAccount = '';
        var destinationAccount = '';

        if (data.customerAmount) {
            if (data.customerAmount > 0) {

                destinationAccount = data.walletSrv.name;
                sourceAccount = data.transferToMeItems[0].guild.name;
                amount = util.tokenizeRialCurrency(data.customerAmount).replace('-', '');

            } else if (data.customerAmount < 0) {

                sourceAccount = data.walletSrv.name;
                destinationAccount = data.transferToMeItems[0].guild.name;
                amount = util.tokenizeRialCurrency(data.customerAmount).replace('-', '');
            }
        } else {

            if (data.transferToMeItems[0].amount > 0) {

                sourceAccount = data.transferToMeItems[1].guild.name;
                destinationAccount = data.transferToMeItems[0].guild.name;
                amount = util.tokenizeRialCurrency(data.transferToMeItems[0].amount);

            } else if (data.transferToMeItems[1].amount > 0) {

                sourceAccount = data.transferToMeItems[0].guild.name;
                destinationAccount = data.transferToMeItems[1].guild.name;
                amount = util.tokenizeRialCurrency(data.transferToMeItems[1].amount);
            }
        }

        var uniqueId = "-";
        if (data.uniqueId) {
            uniqueId = data.uniqueId;
        }

        var description = "-";
        if (data.description) {
            description = data.description;
        }




        var detailText = "<div class='row header-print m-t-25' style='display:none; margin-bottom: 80px;'>\
                              <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail' src='/images/pod-logo.png'/></div>\
                              <div  class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                     <h5>گزارش انتقال بین حساب های کاربر</h5>\
                              </div>\
                              <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail left-logo-print' src='/images/pasargad.png'/></div>\
                       </div>\
                       <div class='m-t-40'>\
                            <h5 class='col-md-6 col-sm-6 col-xs-6 m-b-20 not-show-in-print'>جزئیات بین حساب های کاربر</h5>\
                            <span class='col-md-6 col-sm-6 col-xs-6  text-left'><a href='javascript:;' class='printInfo' "+ hidePrintInMobile + "><i class='material-icons' title='چاپ'>print</i></a></span>\
                         </div>\
                        <div class='m-b-40' style='line-height: 30px;'>\
                             <table class='table table-bordered pagination_detail_table'>\
                                    <tr>\
                                        <td style='width:50%;'><b>سند :</b>"+ documentId + "</td>\
                                        <td><b>شناسه یکتا :</b>"+ uniqueId + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>تاریخ انتقال : </b>"+ date + "</td>\
                                        <td><b>مبلغ انتقال - ریال : </b>"+ amount + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>حساب مبدا : </b>"+ sourceAccount + "</td>\
                                        <td><b>حساب مقصد : </b>"+ destinationAccount + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td colspan='2'><b>توضیحات :</b>"+ description + "</td>\
                                    </tr>\
                             </table>\
                        </div>";


        res = detailText + res;
        showPrintPageClone = res;


        $(".transaction_showDetail").html(res);
    }
    //-----------------------------------------------------------------------
    function createCreditInvoiceInfo(data, totalData) {
        var res = '';

        var documentId = "-";
        if (totalData.documentId) {
            documentId = totalData.documentId;
        }

        var userName = "-";
        if (data.user) {
            userName = data.user.name + " - " + data.user.id;
        }

        var totalAmount = "-";
        if (data.totalAmount) {
            totalAmount = util.tokenizeRialCurrency(data.totalAmount);
        }

        var date = "-";
        if (data.date) {
            date = util.getShamsiDateTime_Timestamp(data.date);
        }

        var billName = "-";
        if (data.billName) {
            billName = data.billName;
        }

        var status = "-";
        if (data.payed) {
            status = "پرداخت شده";
        } else if (data.canceled) {
            status = "لغو شده";
        }

        var detailText = "<div class='row header-print m-t-25' style='display:none; margin-bottom: 80px;'>\
                              <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail' src='/images/pod-logo.png'/></div>\
                              <div  class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                     <h5>گزارش افزایش اعتبار</h5>\
                              </div>\
                              <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail left-logo-print' src='/images/pasargad.png'/></div>\
                       </div>\
                         <div class='m-t-40'>\
                            <h5 class='col-md-6 col-sm-6 col-xs-6 m-b-20 not-show-in-print'>جزئیات افزایش اعتبار</h5>\
                            <span class='col-md-6 col-sm-6 col-xs-6 text-left'><a href='javascript:;' class='printInfo' "+ hidePrintInMobile + "><i class='material-icons' title='چاپ'>print</i></a></span>\
                         </div>\
                          <div class='m-b-40' style='line-height: 30px;'>\
                              <table class='table table-bordered pagination_detail_table'>\
                                    <tr>\
                                        <td style='width:50%;'><b>سند : </b>"+ documentId + "</td>\
                                        <td><b>کاربر : </b>"+ userName + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>تاریخ : </b>"+ date + "</td>\
                                        <td><b>مبلغ - ریال : </b>"+ totalAmount + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>وضعیت : </b>"+ status + "</td>\
                                        <td><b>نام قبض : </b>"+ billName + "</td>\
                                    </tr>\
                                 </table>\
                             </div>";

        res = detailText + res;
        showPrintPageClone = res;


        $(".transaction_showDetail").html(res);
    }
    //-----------------------------------------------------------------------
    function defaultReport() {
        var res = "<div class='alert alert-warning-notFound'>بزودی تکمیل میگردد</div>";

        $(".transaction_showDetail").html(res);
    }
    //-----------------------------------------------------------------------
    function transactionCondition(documentId) {
        var result;

        for (var i = 1; i < allDataPagination.length; i++) {
            if (allDataPagination[i].documentId == documentId) {
                result = allDataPagination[i];
                break;
            }
        }

        switch (result.entityType) {
            case "Invoice":
                getInvoiceInfo(result);
                break;
            case "SettlementRequest":
                getSettlementInfo(result);
                break;
            case "CreditInvoice":
                getCreditInvoiceInfo(result);
                break;
            case "TransferToMe":
                getTransferFromOwnAccountsInfo(result);
                break;
            case "TransferToContact":
                getTransferToContact(result);
                break;
            default:
                defaultReport();
                break;
        }
    }
    //-----------------------------------------------------------------------
    function getTransferToContact(totalData) {

        var urlAddress = params.getTransferToContactListAddress;
        if (totalData.debtor) {
            urlAddress = params.getTransferToContactToMeListAddress;
        }

        util.ajaxCall(urlAddress,
            "POST",
            {
                entityId: totalData.entityId,
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {

                if (!successResponse.HasError) {
                    createTransferContact(successResponse.Result, totalData);
                } else {
                    util.setErrorState(successResponse.ErrorMessage);
                    $("div.transaction_showDetail").html("<div class='alert alert-warning'>" + successResponse.ErrorMessage + "</div>");
                }

            }, function (e) {
                util.setErrorState("خطایی رخ داده است!!");
            });
    }
    //-----------------------------------------------------------------------
    function createTransferContact(data, totalData) {

        var destUser = "-";
        var desName = "-";
        var srcName = "-";
        var srcUser = "-";
        if (totalData.debtor) {
            if (params.currentUser && params.currentUser.id) {
                destUser = params.currentUser.id;

            }
            if (params.currentUser && params.currentUser.name) {
                desName = params.currentUser.name;
            }
            if (data.FromUser && data.FromUser.id) {
                srcUser = data.FromUser.id;
            }
            if (data.FromUser && data.FromUser.name) {
                srcName = data.FromUser.name;
            }
        } else {
            if (data.DestContact && data.DestContact.linkedUser && data.DestContact.linkedUser.username) {
                destUser = data.DestContact.linkedUser.username;
                if (data.DestContact.linkedUser.id) {
                    destUser += " - " + data.DestContact.linkedUser.id
                }
            }
            if (data.DestContact && data.DestContact.linkedUser && data.DestContact.linkedUser.name) {
                desName = data.DestContact.linkedUser.name;
            }


            if (data.SourceUser && data.SourceUser.id) {
                srcUser = data.SourceUser.id;
            }
            if (data.SourceUser && data.SourceUser.name) {
                srcName = data.SourceUser.name;
            }
        }
        var res = "";
        var date = "-";
        if (data.Date) {
            date = util.getShamsiDateTime_Timestamp(data.Date);
        }

        var amount = "-";
        if (data.Amount) {
            amount = util.tokenizeRialCurrency(data.Amount);
        }
        var wallet = "-";
        if (data.WalletSrv && data.WalletSrv.name) {
            wallet = data.WalletSrv.name;
        }

        var detailText = "<div>\
                               <div class='row header-print m-t-25  m-b--25' style='display:none; margin-bottom: 80px;'>\
                                   <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail' src='/images/pod-logo.png'/></div>\
                                   <div  class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                     <h5>جزئیات انتقال اعتبار به مخاطب</h5>\
                              </div>\
                              <div class='col-lg-2 col-md-2 col-sm-2'><img class='logo-img-detail left-logo-print' src='/images/pasargad.png'/></div>\
                            </div>\
                                <h5 class='not-show-in-print m-t-30 m-b-30 col-md-6'>جزئیات انتقال اعتبار به مخاطب</h5>\
                                 <div class='m-t-30 m-b-30 col-md-6 text-left'>\
                                    <a href='javascript:;' class='printInfo'><i class='material-icons' title='چاپ'>print</i></a>\
                                 </div>\
                                <table class='table table-bordered dataTable'>\
                                    <tr>\
                                        <td style='width:50%;'><b>شناسه مشتری مبدا : </b>"+ srcUser + "</td>\
                                        <td><b>نام مشتری مبدا : </b>"+ srcName + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>مشتری مقصد : </b>"+ destUser + "</td>\
                                        <td><b>کیف پول : </b>"+ wallet + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>مبلغ - ریال: </b>"+ amount + "</td>\
                                        <td><b>تاریخ انتقال : </b>"+ date + "</td>\
                                    </tr>\
                                    </table>\
                          </div>";

        res = detailText + res;
        showPrintPageClone = res;

        $(".transaction_showDetail").html(res);
    }
    //-----------------------------------------------------------------------
    function preparedData(isRequestxls, callback) {

        var fromDate = dateRangeClass.getFromDate();
        var toDate = dateRangeClass.getToDate();
        var fromAmount = priceRangeClass.getFromPrice();
        var toAmount = priceRangeClass.getToPrice();
        var desc = $("#txt_desc").val();

        sendData = {
            size: report_size,
            pageNumber: 1,
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
        };

        //--- check date range ----
        try {
            dateRangeClass.validation();
        } catch (e) {
            util.showModalError(e);
            return false;
        }

        //--- check price range ----
        try {
            priceRangeClass.validation();
        } catch (e) {
            util.showModalError(e);
            return false;
        }

        if (isRequestxls) {
            if (fromDate == "" || toDate == "") {
                util.showModalError("برای دریافت فایل اکسل بازه تاریخ را ارسال نمایید ");
                return false;
            }
        }
        if (fromDate != "") {
            sendData.dateFrom = fromDate;
        }

        if (toDate != "") {
            sendData.dateTo = toDate;
        }
        if (fromAmount != "") {
            sendData.amountFrom = fromAmount;
        }

        if (toAmount != "") {
            sendData.amountTo = toAmount;
        }

        if (desc) {
            sendData.desc = desc;
        }
        if (callback) {
            callback();
        }

    }
    //---------------------------------------------------------
    function callserviceGetExcel() {
        util.showBackdrop();
        util.ajaxCall(params.reportAddress,
            'POST',
            sendData,
            function (successResponse) {
                if (!successResponse.HasError) {
                    downloadExcel(successResponse.Result,
                        function () {
                            util.hideBackdrop();
                            doSubmitReport();
                        });
                }
                else {
                    util.hideBackdrop();
                    util.showModalError(successResponse.ErrorMessage);
                }
            },
            function (e) {
                util.hideBackdrop();
                util.showModalError("خطایی رخ داده است!!");
            });
    }
    //---------------------------------------------------------
    function downloadExcel(JSONData, callback) {

        if (JSONData) {
            var arrData = typeof JSONData != 'object' ? JSON.parse(JSONData) : JSONData;
            var row = [];
            var serverData = [];
            for (var i = 0; i < arrData.cols.length; i++) {
                row.push(arrData.cols[i].key);
            }
            if (arrData.rows && arrData.rows.length > 0) {
                for (var i = 0; i < arrData.rows.length; i++) {
                    var rows = [];
                    for (var index in arrData.rows[i].cols) {
                        if (arrData.rows[i].cols[index] != null) {
                            rows.push(arrData.rows[i].cols[index]);
                        } else {
                            rows.push("-");
                        }
                    }
                    serverData.push(rows);
                }
            }
            var workbook = ExcelBuilder.Builder.createWorkbook();
            var worksheet = workbook.createWorksheet({ name: 'transaction' });

            serverData.unshift(row)
            var loanTable = new ExcelBuilder.Table();
            loanTable.setReferenceRange([1, 1], [row.length, serverData.length]);
            loanTable.setTableColumns(row);
            worksheet.sheetView.showGridLines = true;
            worksheet.setData(serverData);
            workbook.addWorksheet(worksheet);

            worksheet.addTable(loanTable);
            workbook.addTable(loanTable);

            ExcelBuilder.Builder.createFile(workbook).then(function (data) {
                var byteCharacters = atob(data);
                var byteNumbers = new Array(byteCharacters.length);
                for (let i = 0; i < byteCharacters.length; i++) {
                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                }
                var byteArray = new Uint8Array(byteNumbers);
                var blob = new Blob([byteArray], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
                var url = window.URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = "transaction_" + new Date().getMilliseconds() + ".xlsx";
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                window.URL.revokeObjectURL(url);
            });

            if (callback) {
                callback();
            }
        }
    }
    //-----------------------------------------------------------------------
    init();
    //-----------------------------------------------------------------------
}