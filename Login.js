function login(params) {

    //---------------------------------------------------------------
    function init() {
        console.log("login init");

        initEvent();

        if (params.defaultData) {
            if (!params.defaultData.HasError) {
                var currentQueryString = util.getQueryStringParameters(location.href);
                if (currentQueryString) {
                    if (currentQueryString.hasOwnProperty("logout")) {
                        return false;
                    }
                }

                if (params.defaultData.Result) {
                    if (params.defaultData.Result.Token && params.defaultData.Result.User && !params.defaultData.Result.SSOUri) {
                        util.setTokenToCookie(params.defaultData.Result.Token);
                        var user = params.defaultData.Result.User;

                        console.log(user.UserGroupList);
                        var userInfo = { "ProfileImage": user.ProfileImage, "Name": user.Name, "Username": user.Username, "Id": user.Id, "Image": user.Image, "NickName": user.NickName, Podid: user.PodId, financialLevelSrv: user.financialLevelSrv, UserGroupList: user.UserGroupList };
                        util.setUserInfoToCookie(userInfo);
                        util.setAreaPanelToLocalStorage(user.AreaList);
                        util.setUserGruopToLocalStorage(user.UserGroupList);

                        console.log("login -> redirect to contrinueUrl or HomeAddress");
                        window.location.href = params.defaultData.Result.ContinueUrl ? params.defaultData.Result.ContinueUrl : params.homeAddress;
                    } else {
                        console.log("login -> redirect to sso url");
                        window.location.href = params.defaultData.Result.SSOUri;
                    }
                } else {
                    if (util.getTokenFromCookie() && util.getUserInfofromCookie() && util.getAreaPanelFromLocalStorage() != null && util.getUserGruopFromLocalStorage() != null) {
                        console.log("login -> redirect to  HomeAddress");
                        window.location.href = params.homeAddress;
                    }
                }
            } else {
                console.log(params.defaultData);
                $("#loginState").html(params.defaultData.ErrorMessage);
                $(".dispatchLogout").html("متوجه شدم");
                util.showModalError(params.defaultData.ErrorMessage);
                return false;
            }
        }
    }
    //---------------------------------------------------------------
    function initEvent() {
        $("body").on("click", "a.login", function () {
            console.log("login -> redirect to login address");
            window.location.href = params.loginAddress;
        });
        $("body").on("click", "a.dispatchLogout", function () {
            util.logout(params.logoutAddress);
        });
    }

    //---------------------------------------------------------------
    init();
    //---------------------------------------------------------------
}