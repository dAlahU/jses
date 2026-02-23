'use strict';

if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/service-worker.js', {
        scope: '/'
    }).then(function(registration) {
        console.log('Service worker registration succeeded:');
    }).catch(function(err) {
        console.log('Service worker registration failed:', err);
    });
}
$("#modalApp").on('hidden.bs.modal', function() {
    $("#bannerApp").removeClass("hideBanner");
    $("#bannerApp").addClass("appInstallContainer");
});

var installPromptEvent;
var addedApp = "addedApp";
$("#modalApp .btn-confirm").on("click", function() {
    $.cookie(addedApp, true);
    $("#bannerApp").remove();
});

var url = window.location.href.slice(window.location.href.indexOf('?') + 1).split('&');

if (url[0] == "standalone=true") {
    $.cookie(addedApp, true);
}
if (url[0] != "standalone=true" && /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) {
    if ($.cookie(addedApp) != "true") {
        $("#bannerApp").removeClass("hideBanner");
        $("#bannerApp").addClass("appInstallContainer");
    }
}
window.addEventListener('beforeinstallprompt', function(e) {
    e.preventDefault();
    installPromptEvent = e;
});
$('.addToHome').on('click', function(e) {
    e.preventDefault();

    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
        $(".modal-body").html("<ul>\
			<li class='flex items-start mb-3'>\
                            <i class='bi bi-globe'></i>\
                            <span class='mr-2'>1.با مرورگر سافاری وارد شوید.</span>\
                        </li>\
                        <li class='flex items-start mb-3'>\
                            <i class='bi bi-box-arrow-up'></i>\
                            <span class='mr-2'>2.در نوار پایین دکمه Share را بزنید.</span>\
                        </li>\
                        <li class='flex items-start mb-3' >\
                            <i class='bi bi-plus-square'></i>\
                            <span class='mr-2'>3.دکمه Add to Home Screen را انتخاب کنید.</span>\
                        </li>\
                        <li class='flex items-start mb-3'>\
                            <i class='bi bi-plus-square'></i>\
                            <span class='mr-2'>4.در مرحله آخر روی دکمه Add بزنید.</span>\
                        </li>\
                    </ul>");
        $("#modalApp").prop("class", "modal fade show").addClass($(undefined).data("direction"));
        $("#bannerApp").addClass("hideBanner");
        $("#modalApp").modal("show");
    } else {
        $(".modal-body").html("<ul>\
                        <li class='flex items-start mb-3'>\
                            <i class='bi bi-three-dots-vertical'></i>\
                            <span class='mr-2'>1.تنظیمات مرورگر را باز نمایید.</span>\
                        </li>\
                        <li class='flex items-start mb-3'>\
                            <i class='bi bi-phone'></i>\
                            <span class='mr-2'>2.گزینه Add to Home Screen یا Install app  را انتخاب نماید.</span>\
                        </li>\
                        <li class='flex items-start mb-3'>\
                            <i class='bi bi-plus-square'></i>\
                            <span class='mr-2'>3.در مرحله آخر روی دکمه Install بزنید.</span>\
                        </li>\
                    </ul>");
        $("#modalApp").prop("class", "modal fade show").addClass($(undefined).data("direction"));
        $("#bannerApp").addClass("hideBanner");
        $("#modalApp").modal("show");
    }
});