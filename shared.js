function shared() { }
//--------------------------------------------------------------------------------------
shared.createTransferUserToUserInfo = function (result, dataRow) {

    var res = "";
    var documentId = "-";
    if (dataRow.documentId) {
        documentId = dataRow.documentId;
    }
    var amount = "-";
    if (result.amount) {
        amount = util.tokenizeRialCurrency(result.amount);
    }

    var date = '-';
    if (result.date) {
        date = util.getShamsiDateTime_Timestamp(result.date);
    }


    var destUser = "-";
    if (result.destUser) {
        destUser = result.destUser.name + " - " + result.destUser.id;
    }

    var srcUser = "-";
    if (result.srcUser) {
        srcUser = result.srcUser.name + " - " + result.srcUser.id;
    }

    var issuerUser = "-";
    if (dataRow.issuerName) {
        issuerUser = dataRow.issuerName;
    }

    var description = "-";
    if (result.description) {
        description = result.description;
    }
    var header = "<div class='header-print'>\
                        <div id='section-to-print' class='row m-t-25'>\
                            <div class='col-lg-2 col-md-2 col-sm-2'>\
                                <img class='logo-img-print' src='/images/pod-logo.png'>\
                            </div>\
                            <div class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                <h6>جزئیات انتقال کاربر به کاربر</h6>\
                            </div>\
                            <div class='col-lg-2 col-md-2 col-sm-2'>\
                                <img class='logo-img-print left-logo-print' src='/images/pasargad.png'>\
                            </div>\
                        </div>\
                    </div>";
    var detailText = "<div id='section-to-print'>\
                                <div class='m-t-20 noprint'>\
                                    <h6 class='col-md-6 col-sm-6 col-xs-6 m-b-20'>جزئیات انتقال کاربر به کاربر</h6>\
                                    <span class='col-md-6 col-sm-6 col-xs-6  text-left'><a href='javascript:;' class='printInfo'><i class='material-icons' title='چاپ'>print</i></a>\
                                    </span>\
                                </div>\
                                <table class='table table-bordered dataTable'>\
                                    <tr>\
                                       <td><b>سند : </b>"+ documentId + "</td>\
                                       <td><b>مبلغ : </b>"+ amount + " ریال</td>\
                                       <td><b>تاریخ انتقال : </b>"+ date + "</td>\
                                    </tr>\
                                     <tr>\
                                       <td><b>کاربر مبدا : </b>"+ srcUser + "</td>\
                                       <td><b>کاربر مقصد : </b>"+ destUser + "</td>\
                                       <td><b>کاربر صادر کننده سند : </b>"+ issuerUser + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td colspan='7'><b>توضیحات : </b>"+ description + "</td>\
                                    </tr>\
                                    </table>\
                          </div>";

    res = header + detailText;
    $(".accountBill_showDetail").html(res);
    return res;
}
//---------------------------------------------------------
shared.createTransferContact = function createTransferContact(data) {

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

    var destUser = "-";
    if (data.DestContact && data.DestContact.linkedUser && data.DestContact.linkedUser.username) {
        destUser = data.DestContact.linkedUser.username;
        if (data.DestContact.linkedUser.id) {
            destUser += " - " + data.DestContact.linkedUser.id
        }
    }
    var desName = "-";
    if (data.DestContact && data.DestContact.linkedUser && data.DestContact.linkedUser.name) {
        desName = data.DestContact.linkedUser.name;
    }

    var srcUser = "-";
    if (data.SourceUser && data.SourceUser.id) {
        srcUser = data.SourceUser.id;
    }
    var srcName = "-";
    if (data.SourceUser && data.SourceUser.name) {
        srcName = data.SourceUser.name;
    }



    var header = "<div class='header-print'>\
                        <div id='section-to-print' class='row m-t-25'>\
                            <div class='col-lg-2 col-md-2 col-sm-2'>\
                                <img class='logo-img-print' src='/images/pod-logo.png'>\
                            </div>\
                            <div class='col-lg-8 col-md-8 col-sm-8 header-table-InPrint print_titel text-center'>\
                                <h6>جزئیات انتقال اعتبار به مخاطب</h6>\
                            </div>\
                            <div class='col-lg-2 col-md-2 col-sm-2'>\
                                <img class='logo-img-print left-logo-print' src='/images/pasargad.png'>\
                            </div>\
                        </div>\
                    </div>";
    var detailText = "<div id='section-to-print'>\
                                <div class='m-t-20 noprint'>\
                                    <h6 class='col-md-6 col-sm-6 col-xs-6 m-b-20'>جزئیات انتقال اعتبار به مخاطب</h6>\
                                    <span class='col-md-6 col-sm-6 col-xs-6  text-left'><a href='javascript:;' class='printInfo'><i class='material-icons' title='چاپ'>print</i></a>\
                                    </span>\
                                </div>\
                               <table class='table table-bordered dataTable'>\
                                    <tr>\
                                        <td><b>شناسه مشتری مبدا : </b>"+ srcUser + "</td>\
                                        <td><b>نام مشتری مبدا : </b>"+ srcName + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>مشتری مقصد : </b>"+ destUser + "</td>\
                                        <td><b>نام مشتری مقصد : </b>"+ desName + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td><b>مبلغ - ریال: </b>"+ amount + "</td>\
                                        <td><b>کیف پول : </b>"+ wallet + "</td>\
                                    </tr>\
                                    <tr>\
                                        <td colspan='2'><b>تاریخ انتقال : </b>"+ date + "</td>\
                                    </tr>\
                                    </table>\
                          </div>";
    res = header + detailText;
    $(".accountBill_showDetail").html(res);
    return res;

}
