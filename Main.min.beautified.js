function main(n) {
    function r() {
        var g = util.getUserInfofromCookie(),
            p = util.getUserGruopFromLocalStorage(),
            w = [],
            l, s, a, e, b, o, v, r, k, c, y, h, d;
        for (g && p || (console.log("user or usergroup is null!;"), window.location.href = n.loginAddress), l = 0; l < p.length; l++) w.push(decrypt(p[l]).toLowerCase());
        if (s = "<ul class='list' style='padding-bottom: 20px'>", i(menu), menu && menu.length > 0)
            for (a = 0; a < menu.length; a++) {
                if (e = menu[a], b = "", e.hasChild === !0 && e.childMenu != null && (b = "menu-toggle"), o = "", e.userGroup && e.userGroup.length > 0 && w.filter(n => e.userGroup.includes(n)).length > 0) {
                    for (s += "<li>                                        <a href='" + t(e.href) + "' class='" + b + "'>                                            <i class='material-icons'>" + e.icon + "<\/i>                                            <span>" + e.name + "<\/span>                                        <\/a>", o += "<ul class='ml-menu'>", v = 0; v < e.childMenu.length; v++) {
                        if (r = e.childMenu[v], k = "", r.hasChild === !0 && r.childMenu != null && (k = "menu-toggle"), c = "", r.userGroup && r.userGroup.length > 0 && w.filter(n => r.userGroup.includes(n)).length > 0 && (o += "<li>                                                <a href='" + t(r.href) + "' class='" + k + "'>                                                    <i class='material-icons'>" + r.icon + "<\/i>                                                    <span>" + r.name + "<\/span>                                                <\/a>", r.hasChild === !0 && r.childMenu != null && r.childMenu.length > 0)) {
                            for (c += "<ul class='ml-menu secondLevel'>", y = 0; y < r.childMenu.length; y++) h = r.childMenu[y], d = "", h.hasChild === !0 && h.childMenu != null && (d = "menu-toggle"), c += "<li>                                                                <a href='" + t(h.href) + "' class='" + d + "'>                                                                    <i class='material-icons'>" + h.icon + "<\/i>                                                                    <span>" + h.name + "<\/span>                                                                <\/a>                                                            <\/li>";
                            c += "<\/ul>"
                        }
                        o += c;
                        o += "<\/li>"
                    }
                    o += "<\/ul>"
                }
                s += o;
                s += "<\/li>"
            }
        s += "<\/ul>";
        $("#menuContainer").html(s);
        f();
        u()
    }

    function i(t) {
        for (let u = 0; u < t.length; u++)
            if (t[u].childMenu != null && t[u].childMenu.length > 0 && i(t[u].childMenu), t[u].href.includes("{ChargeWalletAddress}")) {
                var r = t[u].href.replace("{ChargeWalletAddress}", n.chargeWalletAddress);
                t[u].href = r
            }
    }

    function u() {
        $("body").on("click", "a.logout", function() {
            util.logout(n.logoutAddress)
        })
    }

    function f() {
        var t = util.getUserInfofromCookie(),
            f, e;
        if (!t) return console.log("user info is null"), !1;
        var r = "-",
            i = "-",
            u = t.Image || n.profileImageAddress;
        t.name && (r = t.Name);
        t.Username && (i = t.Username);
        t.ProfileImage && (u = t.ProfileImage);
        f = "<i class='material-icons'>arrow_drop_down<\/i>                                <span>" + i + "<\/span>                                <img src='" + u + "' alt ='" + i + "'/>";
        $("#topMenuDropDownUser").html(f);
        e = "<p>" + r + "<\/p>                        <p>(" + i + ")<\/p>                        <p>(شناسه یکتا:" + util.getUserIdentifier() + ")<\/p>";
        $("#dropdown-menu-detail").html(e)
    }

    function t(n) {
        return n ? n : "javascript:;"
    }
    r()
}

function encrypt(n) {
    var t = CryptoJS.AES.encrypt(n, key, {
        iv: iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC
    });
    return t.toString()
}

function decrypt(n) {
    var t = CryptoJS.AES.decrypt(n, key, {
        iv: iv,
        padding: CryptoJS.pad.Pkcs7,
        mode: CryptoJS.mode.CBC
    });
    return t.toString(CryptoJS.enc.Utf8)
}
var key = CryptoJS.enc.Utf8.parse("M+5LZ4lGfiX0Dxrz"),
    iv = CryptoJS.enc.Utf8.parse("+w9adNtVqSF9g06I");