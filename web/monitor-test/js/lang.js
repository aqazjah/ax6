(function ($) {
    I18N.loadSavedLang();

    function applyStaticText() {
        var t = I18N.t;

        document.title = t("pageTitle");
        $("meta[name='description']").attr("content", t("metaDescription"));
        $("html").attr("lang", I18N.getLang());

        $(".appheadline h1").text(t("title"));
        $("#welcome_test > h2").text(t("chooseTests"));
        $(".selecttext1").text(t("testPattern"));
        $(".selecttext2").text(t("defectivePixels"));
        $(".selecttext3").text(t("uniformity"));
        $(".selecttext4").text(t("colorDistances"));
        $(".selecttext5").text(t("gradients"));
        $(".selecttext6").text(t("sharpness"));
        $(".selecttext7").text(t("viewingAngle"));
        $(".selecttext8").text(t("gamma"));
        $(".selecttext9").text(t("responseTime"));
        $("#select_all").text(t("selectAll"));
        $("#select_none").text(t("selectNone"));
        $(".button_manual").text(t("viewSetupGuide"));
        $(".button_starttest").text(t("startTest"));
        $(".gostart").text(t("backToOverview"));
        $(".gotest").text(t("jumpToTest"));
        $("#infoalert h2").text(t("note"));
        $("#infoalert .but_welcome").html("&nbsp;&nbsp;" + t("close") + "&nbsp;&nbsp;");

        var manualSlides = $("#manual-container .slides > li");
        $(manualSlides[0]).find("h2").html(t("manualNavTitle"));
        $(manualSlides[0]).find("p").html(t("manualNavText"));
        $(manualSlides[1]).find("h2").html(t("manualSpaceTitle"));
        $(manualSlides[1]).find("p").html(t("manualSpaceText"));
        $(manualSlides[2]).find("h2").html(t("manualExitTitle"));
        $(manualSlides[2]).find("p").html(t("manualExitText"));
        $(manualSlides[3]).find("p").html(t("manualBrowserText"));

        var tests = [
            { id: 1, title: "test1Title", desc: "test1Desc" },
            { id: 2, title: "test2Title", desc: "test2Desc" },
            { id: 3, title: "test3Title", desc: "test3Desc" },
            { id: 4, title: "test4Title", desc: "test4Desc" },
            { id: 5, title: "test5Title", desc: "test5Desc" },
            { id: 6, title: "test6Title", desc: "test6Desc" },
            { id: 7, title: "test7Title", desc: "test7Desc" },
            { id: 8, title: "test8Title", desc: "test8Desc" },
            { id: 9, title: "test9Title", desc: "test9Desc" },
            { id: 10, title: "test10Title", desc: "test10Desc" },
            { id: 11, title: "test11Title", desc: "test11Desc" },
            { id: 12, title: "test12Title", desc: "test12Desc" },
            { id: 13, title: "test13Title", desc: "test13Desc" }
        ];

        function setPanelDescription($copy, html) {
            var $desc = $copy.children(".i18n-desc");
            if (!$desc.length) {
                $desc = $('<span class="i18n-desc"></span>');
                $copy.contents().filter(function () {
                    return this.nodeType === 3 && $.trim(this.nodeValue) !== "";
                }).remove();
                $copy.prepend($desc);
            }
            $desc.html(html);
        }

        tests.forEach(function (test) {
            var $panel = $("#test" + test.id);
            $panel.find(".adjhead h2").text(t(test.title));
            if (test.id === 13) {
                var $first = $panel.find(".adjcopy > .fleft").first();
                $first.find(".i18n-desc").remove();
                $first.html('<span class="i18n-desc"></span>');
                $first.find(".i18n-desc").html(t("test13Desc1") + "<br>" + t("test13Desc2"));
            } else {
                setPanelDescription($panel.find(".adjcopy").first(), t(test.desc));
            }
        });

        $("#test7 .adjcopy h3").text(t("grayTone"));
        $("#test8 .adjcopy > div").eq(0).find("h3").text(t("background"));
        $("#test8 .adjcopy > div").eq(1).find("h3").text(t("rectangle"));
        $("#test9 .adjcopy > div").eq(0).find("h3").text(t("colorAtEdge"));
        $("#test9 .adjcopy > div").eq(1).find("h3").text(t("steps"));
        $("#test10 .adjcopy > div").eq(0).find("h3").text(t("color"));
        $("#test10 .adjcopy > div").eq(1).find("h3").html(t("fontSize") + "<span>" + t("fontSizeUnit") + "</span>");
        $("#test12 .adjcopy h3").text(t("levels"));
        $("#test13 .adjcopy h3").eq(0).text(t("background"));
        $("#test13 .adjcopy h3").eq(1).text(t("leftRectangle"));
        $("#test13 .adjcopy h3").eq(2).text(t("rightRectangle"));
        $("#test13 .adjcopy h3").eq(3).html(t("speed") + "<span>" + t("speedUnit") + "</span>");
        $("#test13 .adjcopy h3").eq(4).html(t("distance") + "<span>" + t("distanceUnit") + "</span>");

        $("#blackonwhite").text(t("blackOnWhite"));
        $("#whiteonblack").text(t("whiteOnBlack"));
        $("#resetslider, #resettesttext, #resetchase").text(t("resetSettings"));

        $("#gcolor option").each(function () {
            $(this).text(I18N.gradientColorLabel($(this).val()));
        });

        $("select.setting option").each(function () {
            $(this).text(I18N.colorLabel($(this).val()));
        });
    }

    function updatePagenames() {
        if (typeof pagenames !== "undefined") {
            pagenames.length = 0;
            Array.prototype.push.apply(pagenames, I18N.t("pagenames"));
        }
    }

    function refreshMenus() {
        if (typeof pointer !== "undefined" && typeof leftmenu === "function" && $("#screentest").is(":visible")) {
            leftmenu(pointer);
        }
    }

    function patchRuntimeMessages() {
        window.checkscaling = function (mode) {
            var mac = isMacintosh();
            var win = isWindows();
            var zoomHint = mac ? I18N.t("appleKeyZoom") : "";
            var device = detectZoom.device();

            devicecalc = device % 1;
            devicecalc8 = device % 0.01;

            if (isMobile.any()) {
                alertmobile();
            } else if (devicecalc === 0 || win) {
                if (devicecalc !== 0 && win) {
                    openinfo(I18N.t("alertDesktopZoom") + zoomHint);
                } else if (mode === "test") {
                    BigScreen.toggle(element);
                }
            } else {
                openinfo(I18N.t("alertBrowserZoom") + zoomHint);
            }
        };

        window.alertmobile = function () {
            openinfo(I18N.t("alertMobile"));
        };

        var originalToggle = window.togglemonitortest;
        window.togglemonitortest = function () {
            if (isMobile.any()) {
                alertmobile();
            } else if (numpages > 0 || singletest || pixeltest) {
                singletest = false;
                if (BigScreen.enabled) {
                    if (teston === 0) {
                        checkscaling("test");
                        testscaling = true;
                    } else {
                        BigScreen.toggle(element);
                    }
                } else {
                    alert(I18N.t("alertBrowserUpdate"));
                }
            }
        };

        var originalSingle = window.singlemonitortest;
        window.singlemonitortest = function (num) {
            singletest = true;
            singlenumber = num;
            if (isMobile.any()) {
                alertmobile();
            } else if (BigScreen.enabled) {
                if (teston === 0) {
                    checkscaling("test");
                    testscaling = true;
                } else {
                    BigScreen.toggle(element);
                }
            } else {
                alert(I18N.t("alertBrowserUpdate"));
            }
        };

        window.openanewwindow = function () {
            newnumber++;
            var windowname = "newTest" + newnumber;
            var url = $(location).attr("href") + "?newwindow";
            var features = "location=yes,height=640,width=800,scrollbars=yes,status=no";
            var child = window.open(url, "_blank", features);
            setTimeout(function () {
                if (child && child.openinfo) {
                    child.openinfo(I18N.t("alertNewWindow"));
                }
            }, 500);
        };
    }

    function setLanguage(lang) {
        I18N.setLang(lang);
        applyStaticText();
        updatePagenames();
        refreshMenus();
        $("#lang-switcher button").removeClass("active");
        $('#lang-switcher button[data-lang="' + lang + '"]').addClass("active");
    }

    function initSwitcher() {
        $("#lang-switcher").hide();
        setLanguage(I18N.getLang());
        $(document).on("ax6:prefs", function () {
            if (window.ax6 && ax6.prefs) {
                var lang = ax6.prefs.get().lang;
                if (lang !== I18N.getLang()) setLanguage(lang);
            }
        });
    }

    function syncChromeVisibility() {
        var welcomeOn = $("#welcome-container").is(":visible");
        var manualOn = $("#manual-container").is(":visible");
        document.body.classList.toggle("ax6-testing", !welcomeOn && !manualOn);
    }

    $(function () {
        patchRuntimeMessages();
        initSwitcher();
        syncChromeVisibility();
        if (window.MutationObserver) {
            var obs = new MutationObserver(syncChromeVisibility);
            ["welcome-container", "manual-container"].forEach(function (id) {
                var el = document.getElementById(id);
                if (el) obs.observe(el, { attributes: true, attributeFilter: ["style", "class"] });
            });
        }
        $(document).on("webkitfullscreenchange mozfullscreenchange fullscreenchange", syncChromeVisibility);
    });
})(jQuery);