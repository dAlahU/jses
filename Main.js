function main(params) {

    //---------------------------------------------------------------
    function init() {
        var user = util.getUserInfofromCookie();
        var encryptUserGroup = util.getUserGruopFromLocalStorage();
        var userPermission = [];
        if (!user || !encryptUserGroup) {
            console.log("user or usergroup is null!;");
            window.location.href = params.loginAddress;
        }
        for (var k = 0; k < encryptUserGroup.length; k++) {
            userPermission.push(decrypt(encryptUserGroup[k]).toLowerCase());
        }
        var menuContent = "<ul class='list' style='padding-bottom: 20px'>";
        HandleWalletChargeMenu(menu);
        if (menu && menu.length > 0) {
            for (var i = 0; i < menu.length; i++) {
                var menuLvl1 = menu[i];
                var lvl1Class = "";
                if (menuLvl1.hasChild === true && menuLvl1.childMenu != null) {
                    lvl1Class = "menu-toggle";
                }
                var level2Html = "";
                if (menuLvl1.userGroup &&
                    menuLvl1.userGroup.length > 0 &&
                    (userPermission.filter(ug => menuLvl1.userGroup.includes(ug)).length > 0)) {
                    menuContent += "<li>\
                                        <a href='" + getLinkHref(menuLvl1.href) + "' class='" + lvl1Class + "'>\
                                            <i class='material-icons'>"+ menuLvl1.icon + "</i>\
                                            <span>"+ menuLvl1.name + "</span>\
                                        </a>";
                    level2Html += "<ul class='ml-menu'>";

                    for (var l = 0; l < menuLvl1.childMenu.length; l++) {
                        var menuLvl2 = menuLvl1.childMenu[l];
                        var lvl2Class = "";
                        if (menuLvl2.hasChild === true && menuLvl2.childMenu != null) {
                            lvl2Class = "menu-toggle";
                        }

                        var level3Html = "";
                        if (menuLvl2.userGroup &&
                            menuLvl2.userGroup.length > 0 &&
                            (userPermission.filter(ug => menuLvl2.userGroup.includes(ug)).length > 0)) {
                            level2Html += "<li>\
                                                <a href='" + getLinkHref(menuLvl2.href) + "' class='" + lvl2Class + "'>\
                                                    <i class='material-icons'>"+ menuLvl2.icon + "</i>\
                                                    <span>"+ menuLvl2.name + "</span>\
                                                </a>";

                            if (menuLvl2.hasChild === true &&
                                menuLvl2.childMenu != null &&
                                menuLvl2.childMenu.length > 0) {

                                level3Html += "<ul class='ml-menu secondLevel'>";

                                for (var p = 0; p < menuLvl2.childMenu.length; p++) {
                                    var menuLvl3 = menuLvl2.childMenu[p];
                                    var lvl3Class = "";
                                    if (menuLvl3.hasChild === true && menuLvl3.childMenu != null) {
                                        lvl3Class = "menu-toggle";
                                    }

                                    level3Html += "<li>\
                                                                <a href='" + getLinkHref(menuLvl3.href) + "' class='" + lvl3Class + "'>\
                                                                    <i class='material-icons'>"+ menuLvl3.icon + "</i>\
                                                                    <span>"+ menuLvl3.name + "</span>\
                                                                </a>\
                                                            </li>";

                                }

                                level3Html += "</ul>";
                            }
                        }

                        level2Html += level3Html;

                        level2Html += "</li>";
                    }

                    level2Html += "</ul>";
                }
                menuContent += level2Html;
                menuContent += "</li>";
            }
        }
        menuContent += "</ul>";
        $("#menuContainer").html(menuContent);
        fillDropdownHeader();
        initEvent();
    }

    function HandleWalletChargeMenu(menus) {
        for (let index = 0; index < menus.length; index++) {
            if (menus[index].childMenu != null && menus[index].childMenu.length > 0) {
                HandleWalletChargeMenu(menus[index].childMenu);
            }
            if (menus[index].href.includes('{ChargeWalletAddress}')) {
                var setData = menus[index].href.replace('{ChargeWalletAddress}', params.chargeWalletAddress)
                menus[index].href = setData;
            }
        }
    }


    //---------------------------------------------------------------
    function initEvent() {
        $("body").on("click", "a.logout", function () {
            util.logout(params.logoutAddress);
        });
    }

    //---------------------------------------------------------------
    function fillDropdownHeader() {

        var userInfo = util.getUserInfofromCookie();
        if (!userInfo) {
            console.log("user info is null");
            return false;
        }
        var fullName = "-";
        var username = "-";
        var profileImage = userInfo.Image || params.profileImageAddress;

        if (userInfo.name) {
            fullName = userInfo.Name;
        }

        if (userInfo.Username) {
            username = userInfo.Username;
        }

        if (userInfo.ProfileImage) {
            profileImage = userInfo.ProfileImage;
        }

        var header = "<i class='material-icons'>arrow_drop_down</i>\
                                <span>"+ username + "</span>\
                                <img src='"+ profileImage + "' alt ='" + username + "'/>";
        $("#topMenuDropDownUser").html(header);


        var dropdown = "<p>" + fullName + "</p>\
                        <p>("+ username + ")</p>\
                        <p>(شناسه یکتا:" + util.getUserIdentifier() + ")</p>";

        $("#dropdown-menu-detail").html(dropdown);
    }
    //---------------------------------------------------------------
    function getLinkHref(href) {
        if (href) {
            return href;
        }
        return "javascript:;";
    }
    //---------------------------------------------------------------
    init();
    //---------------------------------------------------------------
}