function HomePage(params) {

    var validationClass = null;
    var linkListData = null;
    var rowLinkId;

    //---------------------------------------------------------------
    function init() {

        console.log("home page init");

        $("[data-toggle='tooltip']").tooltip();

        validationClass = new validation({
            container: "#insertContainer"
        });
        getExLink();
        initEvent();
    }
    //---------------------------------------------------------------
    function initEvent() {

        $("body").on("click", "a.removeFav", function () {
            var pageId = $(this).attr("data-id");

            if (pageId) {
                removeFav(pageId);
            } else {
                console.log("page Id is null");
            }

        });


        $("#insertContainer").on("click", "a.insertLink", function () {
            validationClass.check(function () {
                createLink();
            },
                function () {
                    var hasError = false;

                    var link = $("#link").val().toLowerCase();
                    if (link && !util.isValidUrl(link)) {
                        $(".validationMessageContent[for='link']")
                            .html(validationClass.getMessage("آدرس سایت اشتباه است."));
                        hasError = true;
                    }
                    if (hasError) {
                        return false;
                    }

                    return true;

                });


        });

        $("#linkListContainer").on("click", "a.removeLink", function () {
            var id = $(this).attr("data-id");
            if (id) {
                getConfirm("از حذف لینک اطمینان دارید؟", function () {
                    deleteLink(id);
                });
            }
        });

        $("#linkListContainer").on("click", "a.editRowLink", function () {
            rowLinkId = $(this).attr("data-id");
            if (rowLinkId) {
                var row = linkListData.find(c => c.Id == rowLinkId);
                if (row != undefined) {
                    $("#link").val(row.Link);
                    $("#title").val(row.Title);
                    $("#insertContainer a.insertLink").hide();
                    $("#insertContainer a.editLink").show();
                    $("#insertContainer a.refresh").show();
                }
            }
        });

        $("#insertContainer").on("click", "a.editLink", function () {
            validationClass.check(function () {
                updateLink();
            },
                function () {
                    var hasError = false;
                    var link = $("#link").val().toLowerCase();
                    if (link && !util.isValidUrl(link)) {
                        $(".validationMessageContent[for='link']")
                            .html(validationClass.getMessage("آدرس سایت اشتباه است."));
                        hasError = true;
                    }
                    if (hasError) {
                        return false;
                    }

                    return true;

                });


        });

        $("#insertContainer").on("click", "a.refresh", function () {
            $("a.editLink").removeClass("disabled");
            $("a.refresh").removeClass("disabled");
            $("#title").val("");
            $("#link").val("");
            $("a.insertLink").show();
            $("a.editLink").hide();
            $("a.refresh").hide();
        });

    }
    //---------------------------------------------------------------
    function removeFav(pageId) {

        var sendData = {
            pageId: pageId,
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
        }

        util.ajaxCall(params.removeFavoritePageAddress,
            "POST",
            sendData,
            function (successResponse) {

                if (!successResponse.HasError) {
                    util.showModalSuccess("از لیست علاقه مندی های شما حذف شد", 1200, function () {
                        location.reload();

                    });
                }
                else {
                    util.showModalError(successResponse.ErrorMessage);
                }

            },
            function () {
                util.showModalError("خطایی رخ داده است!");
            });

    }
    //---------------------------------------------------------------
    function getExLink(callback) {

        $("#linkListContainer").empty();
        util.addLoading($("#linkListContainer"));
        var sendData = {
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
        }

        util.ajaxCall(params.getLinkListAddress,
            "POST",
            sendData,
            function (successResponse) {
                if (!successResponse.HasError) {
                    linkListData = successResponse.Result;
                    fillTable();

                    if (callback) {
                        callback();
                    }
                } else {
                    util.showModalError(successResponse.ErrorMessage);
                    $("#linkListContainer").empty();
                }

            },
            function () {
                util.showModalError("خطایی رخ داده است!");
                $("#linkListContainer").empty();
            });
    }
    //---------------------------------------------------------------
    function createLink() {

        $("a.insertLink").addClass("disabled");

        var sendData = {
            title: $("#title").val(),
            link: $("#link").val().toLowerCase(),
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
        }

        util.ajaxCall(params.createExternalLinkAddress,
            "POST",
            sendData,
            function (successResponse) {
                if (!successResponse.HasError) {
                    getExLink(function () {
                        $("#title").val("");
                        $("#link").val("");
                    });
                }
                else {
                    util.showModalError(successResponse.ErrorMessage);
                    getExLink(function () {
                        $("#title").val("");
                        $("#link").val("");
                        $("a.insertLink").removeClass("disabled");
                    });
                }

            },
            function () {
                util.showModalError("خطایی رخ داده است!");
                getExLink(function () {
                    $("#title").val("");
                    $("#link").val("");
                    $("a.insertLink").removeClass("disabled");
                });

            });
    }
    //---------------------------------------------------------------
    function deleteLink(id) {

        $("#linkListContainer").empty();
        util.addLoading($("#linkListContainer"));

        if (!id) {
            console.log("is is null");
            return false;
        }
        var sendData = {
            id: id,
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
        }

        util.ajaxCall(params.deleteExternalLinkAddress,
            "POST",
            sendData,
            function (successResponse) {
                if (!successResponse.HasError) {
                    if (linkListData && linkListData.length > 0) {
                        for (var i = 0; i < linkListData.length; i++) {
                            if (linkListData[i].Id == id) {
                                linkListData.splice(i, 1);
                                break;
                            }
                        }
                        $("#title").val("");
                        $("#link").val("");
                        fillTable();

                    } else {
                        getExLink();
                    }

                }
                else {
                    util.showModalError(successResponse.ErrorMessage);
                }

            },
            function () {
                util.showModalError("خطایی رخ داده است!");
            });
    }
    //---------------------------------------------------------------
    function updateLink() {
        if (!rowLinkId) {
            console.log("is is null");
            return false;
        }
        $("a.editLink").addClass("disabled");
        $("a.refresh").addClass("disabled");
        $("#linkListContainer").empty();
        util.addLoading($("#linkListContainer"));
        var sendData = {
            id: rowLinkId,
            title: $("#title").val(),
            link: $("#link").val().toLowerCase(),
            __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
        }

        util.ajaxCall(params.updateExternalLinkAddress,
            "POST",
            sendData,
            function (successResponse) {
                if (!successResponse.HasError) {
                    if (linkListData && linkListData.length > 0) {
                        for (var i = 0; i < linkListData.length; i++) {
                            if (linkListData[i].Id == rowLinkId) {
                                linkListData[i].Title = successResponse.Result.Title;
                                linkListData[i].Link = successResponse.Result.Link;
                                break;
                            }
                        }

                        fillTable(function () {
                            $("a.editLink").removeClass("disabled");
                            $("a.refresh").removeClass("disabled");
                            $("#title").val("");
                            $("#link").val("");
                            $("a.insertLink").show();
                            $("a.editLink").hide();
                            $("a.refresh").hide();
                        });
                    } else {
                        getExLink(function () {
                            $("a.editLink").removeClass("disabled");
                            $("a.refresh").removeClass("disabled");
                            $("#title").val("");
                            $("#link").val("");
                            $("a.insertLink").show();
                            $("a.editLink").hide();
                            $("a.refresh").hide();
                        });
                    }
                }
                else {
                    util.showModalError(successResponse.ErrorMessage);
                    getExLink(function () {
                        $("a.editLink").removeClass("disabled");
                        $("a.refresh").removeClass("disabled");
                        $("#title").val("");
                        $("#link").val("");
                        $("a.insertLink").show();
                        $("a.editLink").hide();
                        $("a.refresh").hide();
                    });
                }

            },
            function () {
                util.showModalError("خطایی رخ داده است!");
                getExLink(function () {
                    $("a.editLink").removeClass("disabled");
                    $("a.refresh").removeClass("disabled");
                    $("#title").val("");
                    $("#link").val("");
                    $("a.insertLink").show();
                    $("a.editLink").hide();
                    $("a.refresh").hide();
                });
            });
    }
    //---------------------------------------------------------------
    function fillTable(callback) {

        if (linkListData && linkListData.length > 0) {

            if (linkListData.length >= 8) {
                $("a.insertLink").addClass("disabled");
                $("#restrict-link").show();
            } else {
                $("#restrict-link").hide();
                $("a.insertLink").removeClass("disabled");

            }

            var result = "<div class='col-lg-12 col-md-12 col-sm-12 col-xs-12 homePage_favoriteList'>";
            for (var i = 0; i < linkListData.length; i++) {
                result += "<div class='col-lg-6 col-md-6 col-sm-4 col-xs-6 homePage_favorite' id='fav-link-container'>\
                            <a href='javascript:;' class='editRowLink' data-id='" + linkListData[i].Id + "'><i class='material-icons col-green' style='font-size: 16px; position: relative;top:5px;'>mode_edit</i></a>\
                            <a href='javascript:;' class='removeLink' data-id='" + linkListData[i].Id + "'><i class='material-icons col-red' style='font-size: 16px; position: relative;top:5px;'>close</i></a></td>\
                             <a data-toggle='tooltip' data-placement='top' data-html='true' data-original-title='" + linkListData[i].Link + "' href='" + linkListData[i].Link + "' target=_blank>" + util.limitedStringChar(linkListData[i].Title, 25, "...") + "</a>\
                          </div>";
            }
            result += "</div>";


            $("#linkListContainer").html(result);
            $("[data-toggle='tooltip']").tooltip();

        } else {
            $("#linkListContainer").html("<div class='col-lg-12 col-md-12 col-sm-12 col-xs-12'><span class='m-b-10 m-r-10'>لینک مورد علاقه ای در لیست شما وجود ندارد!</span></div>");
        }
        if (callback) {
            callback();
        }
    }
    //---------------------------------------------------------------
    function getChartJs(type, data) {
        var config = null;
        var labelList = [];
        var dataList = [];
        for (var i = data.rows.length - 1; i > -1; i--) {
            var month = util.limitedStringChar(data.rows[i].cols[1], 4);
            labelList.push(month + "-" + data.rows[i].cols[0]);
            dataList.push(data.rows[i].cols[2]);
        }
        if (type === 'line') {
            config = {
                type: 'line',
                data: {
                    labels: labelList,
                    datasets: [{
                        label: "تعداد خرید ها",
                        data: dataList,
                        borderColor: 'rgba(0, 188, 212, 0.75)',
                        backgroundColor: 'rgb(43 57 144 / 40%)',
                        pointBorderColor: 'rgba(0, 188, 212, 0)',
                        pointBackgroundColor: 'rgba(0, 188, 212, 0.9)',
                        pointBorderWidth: 5
                    }]
                },
                options: {
                    responsive: true,
                    legend: false,
                    animation: {
                        duration: 2000
                    },
                    tooltips: {
                        callbacks: {
                            label: function (tooltipItem, data) {
                                return tooltipItem.yLabel.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                            },
                        },
                    },
                    scales: {
                        yAxes: [{
                            ticks: {
                                callback: function (label, index, labels) {
                                    return label.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                                },
                                beginAtZero: true,
                            },
                            gridLines: {
                                display: false
                            },
                            scaleLabel: {
                                display: true,
                            }
                        }],
                        xAxes: [{
                            ticks: {
                                beginAtZero: true,
                            },
                            gridLines: {
                                display: false
                            },
                            scaleLabel: {
                                display: true,
                            }
                        }]
                    }
                },
            }
        } else if (type === 'bar') {
            config = {
                type: 'bar',
                data: {
                    labels: labelList,
                    datasets: [{
                        label: "تعداد کسب و کارها",
                        data: dataList,
                        backgroundColor: 'rgba(43, 57, 144,  0.4)',
                        borderColor: 'rgba(0, 188, 212, 0.75)',
                        borderWidth: 2,
                    }]
                },
                options: {
                    responsive: true,
                    legend: false,
                    animation: {
                        duration: 2000
                    }, tooltips: {
                        callbacks: {
                            label: function (tooltipItem, data) {
                                return tooltipItem.yLabel.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                            },
                        },
                    },
                    scales: {
                        yAxes: [{
                            ticks: {
                                callback: function (label, index, labels) {
                                    return label.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
                                },
                                beginAtZero: true,
                            },
                            gridLines: {
                                display: false
                            },
                            scaleLabel: {
                                display: true,
                            }
                        }],
                        xAxes: [{
                            ticks: {
                                beginAtZero: true,
                            },
                            gridLines: {
                                display: false
                            },
                            scaleLabel: {
                                display: true,
                            }
                        }]
                    }
                },

            }
        }

        return config;
        //scales: {
        //    yAxes: [{
        //            ticks: {
        //                suggestedMin: 0,
        //            },
        //            gridLines: {
        //                display: false
        //            }
        //        }],
        //        xAxes: [{
        //        gridLines: {
        //            display: false
        //        }
        //    }]
        //    },
    }
    //---------------------------------------------------------------
    function getInvoiceReportLastYear(reportId, callback) {

        util.ajaxCall(params.getLastYearInvoiceChartAddress,
            "POST",
            {
                reportId: reportId,
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {
                if (!successResponse.HasError) {
                    if (callback) {
                        callback(successResponse.Result);
                    }
                }
                else {
                    $("#invoice_chart").html("<div class='alert alert-warning-notFound'>" + successResponse.ErrorMessage + "</div>");
                }
            },
            function () {
                $("#invoice_chart").html("<div class='alert alert-warning-notFound'>خطایی رخ داده است!</div>");
            });
    }
    //---------------------------------------------------------------
    function getBusinessReportLastYear(reportId, callback) {

        util.ajaxCall(params.getLastYearInvoiceChartAddress,
            "POST",
            {
                reportId: reportId,
                __RequestVerificationToken: $('input[name="__RequestVerificationToken"]').val()
            },
            function (successResponse) {
                if (!successResponse.HasError) {
                    if (callback) {
                        callback(successResponse.Result);
                    }
                }
                else {
                    $("#business-chart").html("<div class='alert alert-warning-notFound'>" + successResponse.ErrorMessage + "</div>");
                }
            },
            function () {
                $("#business-chart").html("<div class='alert alert-warning-notFound'>خطایی رخ داده است!</div>");
            });
    }
    //---------------------------------------------------------------
    init();
    //---------------------------------------------------------------
}