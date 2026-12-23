var I18N = (function () {
    var currentLang = "en";

    var strings = {
        en: {
            pageTitle: "Monitor Test",
            metaDescription: "Run full-screen checks for monitor pixels, color uniformity, gradients, sharpness, viewing angles, and response time.",
            title: "MONITOR & DISPLAY TEST",
            chooseTests: "Choose the display checks you would like to run",
            testPattern: "Test pattern",
            defectivePixels: "Dead and stuck pixels",
            uniformity: "Screen uniformity",
            colorDistances: "Color differentiation",
            gradients: "Color and grayscale gradients",
            sharpness: "Text and image sharpness",
            viewingAngle: "Viewing angle",
            gamma: "Gamma",
            responseTime: "Response time",
            selectAll: "Select all",
            selectNone: "Select none",
            viewSetupGuide: "Read the setup guide",
            startTest: "Start selected tests",
            backToOverview: "Back to test selection",
            jumpToTest: "Jump to the test",
            note: "Note:",
            close: "Close",
            resetSettings: "Reset settings",
            grayTone: "Gray Tone",
            background: "Background",
            rectangle: "Rectangle",
            colorAtEdge: "Color at the right edge of the image",
            steps: "Steps",
            color: "Color",
            blackOnWhite: "Black on white",
            whiteOnBlack: "White on black",
            fontSize: "Font size",
            fontSizeUnit: " (point)",
            levels: "Levels",
            leftRectangle: "Left rectangle",
            rightRectangle: "Right rectangle",
            speed: "Speed",
            speedUnit: " (pixels per second)",
            distance: "Distance",
            distanceUnit: " (pixels)",
            manualNavTitle: "NAVIGATION",
            manualNavText: "You can use your mouse, the arrow<br>buttons on the keyboard, or the<br>menu at the left edge of the screen<br>to navigate through the test.",
            manualSpaceTitle: "SHOW AND HIDE<br>INFORMATION",
            manualSpaceText: "Use the space key to show or hide<br>all of the operating elements.",
            manualExitTitle: "END TEST",
            manualExitText: "Use the 'Exit' button at the top right or<br>hit the escape key on your keyboard<br>to end the test ahead of time.",
            manualBrowserText: "Web content is displayed dependent on<br>the color management of the browser.<br>If in doubt, run the test with<br>different browsers.",
            test1Title: "1. TEST PATTERN",
            test1Desc: "Use the test pattern to check the image quality. <br>The circles should be complete and round, the lines in the frequency patterns should be clear and defined, and the color gradients should not have any breaks or banding.",
            test2Title: "2. DEFECTIVE PIXELS ON BLACK",
            test2Desc: "Check if there are any defective pixels on the monitor.<br>All of the pixels should be black. If you see a pixel illuminated in color, this indicates a continuously illuminated subpixel.",
            test3Title: "3. DEFECTIVE PIXELS ON WHITE",
            test3Desc: "Check if there are any defective pixels on the monitor.<br>All of the pixels should be white. If you see a black pixel, this indicates a missing pixel.",
            test4Title: "4. DEFECTIVE PIXELS ON RED",
            test4Desc: "Check if there are any defective pixels on the monitor.<br>All of the pixels should be red. If you see a black pixel, this indicates a missing red subpixel.",
            test5Title: "5. DEFECTIVE PIXELS ON GREEN",
            test5Desc: "Check if there are any defective pixels on the monitor.<br>All of the pixels should be green. If you see a black pixel, this indicates a missing green subpixel.",
            test6Title: "6. DEFECTIVE PIXELS ON BLUE",
            test6Desc: "Check if there are any defective pixels on the monitor.<br>All of the pixels should be blue. If you see a black pixel, this indicates a missing blue subpixel.",
            test7Title: "7. UNIFORMITY",
            test7Desc: "Assess the uniformity of the image using various grayscales. The brightness should be equally distributed across the entire image, and the image shouldn't have any colorful areas.",
            test8Title: "8. COLOR DISTANCES",
            test8Desc: "Check the extent to which your monitor can display similar colors while keeping them differentiable. You can create two color patches to do so. The more similar the two colors that can still be differentiated from one another are, the better your monitor can differentiate between the colors. This test is also well suited for making a direct visual comparison between two different monitors.",
            test9Title: "9. GRADIENTS",
            test9Desc: "Choose a greater viewing distance to check the display of gradients. The grayscale image should be reproduced in the overall view without any unnecessary color and with an even gradient, and, at 256 intervals, there should not be any noticeable abrupt changes in brightness between individual grayscales. At a smaller number of intervals, the respective bars should be clearly differentiable from one another.",
            test10Title: "10. SHARPNESS",
            test10Desc: "This test allows you to determine whether your monitor can reproduce text sharply and without any shadows, independently of other influences, such as text smoothing.",
            test11Title: "11. VIEWING ANGLE",
            test11Desc: "Test the monitor's viewing angle stability. When you increase the viewing angle, the size and shape of the circles displayed should remain almost the same. Slight changes may appear. Less is better.",
            test12Title: "12. GAMMA",
            test12Desc: "Determine your monitor's gamma value. <br> Use the slide bar to change the pattern's grayscale until it blends into the background to the greatest possible extent. The value shown corresponds to your monitor's gamma value.",
            test13Title: "13. RESPONSE TIME",
            test13Desc1: "This test primarily serves to compare the response times of two monitors. Start by selecting a speed that creates clear streaks on the rectangles. However, you should still be able to clearly follow the rectangles visually. Then vary the distance between the rectangles until the lower edge (streak) of the one on the right no longer overlaps the lower edge of the one on the left. The smaller the distance, the shorter the response time. When comparing several monitors, select the same speed.",
            test13Desc2: "You can also use this test to recognize the effects of your monitor's various setting options, such as overdrive, refresh rates and blur reduction.",
            alertBrowserZoom: "<b>Browser zoom enabled</b><br>Set the browser zoom to a level 100% for correct results. <br>",
            alertDesktopZoom: "<b>Browser or desktop zoom enabled</b><br>For correct results, set the zoom factor of your desktop and web browser to a level of 100%. <br>",
            alertMobile: "<b>Mobile Device detected</b><br>This test is only suitable for desktop monitors.",
            alertBrowserUpdate: "Please update your webbrowser.",
            alertNewWindow: "<h3>Test on another monitor</h3>Drag this browser window to the other monitor.",
            appleKeyZoom: "<span>Apple key+0</span>",
            pagenames: [
                "Test Pattern",
                "Defective Pixels on Black",
                "Defective Pixels on White",
                "Defective Pixels on Red",
                "Defective Pixels on Green",
                "Defective Pixels on Blue",
                "Uniformity",
                "Color Distances",
                "Gradients",
                "Sharpness",
                "Viewing Angle",
                "Gamma",
                "Response Time"
            ]
        },
        fa: {
            pageTitle: "تست مانیتور",
            metaDescription: "نمایشگر خود را با آزمون‌های تمام‌صفحهٔ پیکسل، یکنواختی رنگ، گرادیان، وضوح، زاویه دید و زمان پاسخ بررسی کنید.",
            title: "آزمایش مانیتور و نمایشگر",
            chooseTests: "آزمون‌هایی را که می‌خواهید اجرا کنید انتخاب کنید",
            testPattern: "الگوی تصویر",
            defectivePixels: "پیکسل‌های سوخته یا گیرکرده",
            uniformity: "یکنواختی نمایشگر",
            colorDistances: "تفکیک رنگ‌ها",
            gradients: "گرادیان رنگ و خاکستری",
            sharpness: "وضوح متن و تصویر",
            viewingAngle: "زاویهٔ دید",
            gamma: "گاما",
            responseTime: "زمان پاسخ‌گویی",
            selectAll: "انتخاب همه",
            selectNone: "لغو انتخاب همه",
            viewSetupGuide: "مشاهدهٔ راهنمای اجرا",
            startTest: "شروع آزمون‌های انتخاب‌شده",
            backToOverview: "بازگشت به انتخاب آزمون‌ها",
            jumpToTest: "رفتن به تست",
            note: "توجه:",
            close: "بستن",
            resetSettings: "بازنشانی تنظیمات",
            grayTone: "تن خاکستری",
            background: "پس‌زمینه",
            rectangle: "مستطیل",
            colorAtEdge: "رنگ در لبه راست تصویر",
            steps: "مراحل",
            color: "رنگ",
            blackOnWhite: "مشکی روی سفید",
            whiteOnBlack: "سفید روی مشکی",
            fontSize: "اندازه قلم",
            fontSizeUnit: " (نقطه)",
            levels: "سطوح",
            leftRectangle: "مستطیل چپ",
            rightRectangle: "مستطیل راست",
            speed: "سرعت",
            speedUnit: " (پیکسل در ثانیه)",
            distance: "فاصله",
            distanceUnit: " (پیکسل)",
            manualNavTitle: "ناوبری",
            manualNavText: "می‌توانید با ماوس، دکمه‌های جهت‌نما<br>روی صفحه‌کلید، یا منوی کناری صفحه<br>در تست جابه‌جا شوید.",
            manualSpaceTitle: "نمایش و پنهان‌سازی<br>اطلاعات",
            manualSpaceText: "از کلید فاصله (Space) برای نمایش یا پنهان کردن<br>تمام عناصر کنترلی استفاده کنید.",
            manualExitTitle: "پایان تست",
            manualExitText: "از دکمه «خروج» در بالا سمت راست یا<br>کلید Escape روی صفحه‌کلید برای پایان زودهنگام تست استفاده کنید.",
            manualBrowserText: "نمایش محتوای وب به مدیریت رنگ مرورگر بستگی دارد.<br>در صورت تردید، تست را با مرورگرهای مختلف اجرا کنید.",
            test1Title: "۱. الگوی تست",
            test1Desc: "از الگوی تست برای بررسی کیفیت تصویر استفاده کنید.<br>دایره‌ها باید کامل و گرد باشند، خطوط در الگوهای فرکانس باید واضح و مشخص باشند و گرادیان‌های رنگی نباید شکستگی یا نوار داشته باشند.",
            test2Title: "۲. پیکسل‌های معیوب روی مشکی",
            test2Desc: "بررسی کنید آیا پیکسل معیوبی روی مانیتور وجود دارد.<br>همه پیکسل‌ها باید مشکی باشند. اگر پیکسلی رنگی روشن دیدید، نشان‌دهنده زیرپیکسل روشن دائمی است.",
            test3Title: "۳. پیکسل‌های معیوب روی سفید",
            test3Desc: "بررسی کنید آیا پیکسل معیوبی روی مانیتور وجود دارد.<br>همه پیکسل‌ها باید سفید باشند. اگر پیکسل مشکی دیدید، نشان‌دهنده پیکسل مرده است.",
            test4Title: "۴. پیکسل‌های معیوب روی قرمز",
            test4Desc: "بررسی کنید آیا پیکسل معیوبی روی مانیتور وجود دارد.<br>همه پیکسل‌ها باید قرمز باشند. اگر پیکسل مشکی دیدید، نشان‌دهنده زیرپیکسل قرمز مرده است.",
            test5Title: "۵. پیکسل‌های معیوب روی سبز",
            test5Desc: "بررسی کنید آیا پیکسل معیوبی روی مانیتور وجود دارد.<br>همه پیکسل‌ها باید سبز باشند. اگر پیکسل مشکی دیدید، نشان‌دهنده زیرپیکسل سبز مرده است.",
            test6Title: "۶. پیکسل‌های معیوب روی آبی",
            test6Desc: "بررسی کنید آیا پیکسل معیوبی روی مانیتور وجود دارد.<br>همه پیکسل‌ها باید آبی باشند. اگر پیکسل مشکی دیدید، نشان‌دهنده زیرپیکسل آبی مرده است.",
            test7Title: "۷. یکنواختی",
            test7Desc: "یکنواختی تصویر را با خاکستری‌های مختلف ارزیابی کنید. روشنایی باید در کل تصویر به‌طور یکسان توزیع شود و تصویر نباید نواحی رنگی داشته باشد.",
            test8Title: "۸. فاصله رنگی",
            test8Desc: "میزان توانایی مانیتور در نمایش رنگ‌های مشابه با حفظ تمایز بین آن‌ها را بررسی کنید. دو لکه رنگی ایجاد کنید. هرچه دو رنگ مشابه‌تر و همچنان قابل تشخیص باشند، مانیتور شما بهتر عمل می‌کند. این تست برای مقایسه مستقیم دو مانیتور نیز مناسب است.",
            test9Title: "۹. گرادیان‌ها",
            test9Desc: "برای بررسی نمایش گرادیان‌ها از فاصله بیشتری نگاه کنید. تصویر خاکستری باید بدون رنگ اضافی و با گرادیان یکنواخت نمایش داده شود و در ۲۵۶ بازه، تغییر ناگهانی روشنایی دیده نشود. در بازه‌های کمتر، نوارها باید به‌وضوح از هم متمایز باشند.",
            test10Title: "۱۰. وضوح",
            test10Desc: "این تست مشخص می‌کند آیا مانیتور می‌تواند متن را واضح و بدون سایه بازتولید کند، مستقل از عواملی مانند هموارسازی متن.",
            test11Title: "۱۱. زاویه دید",
            test11Desc: "پایداری زاویه دید مانیتور را بسنجید. با افزایش زاویه دید، اندازه و شکل دایره‌ها باید تقریباً ثابت بماند. تغییرات جزئی ممکن است دیده شود. کمتر بهتر است.",
            test12Title: "۱۲. گاما",
            test12Desc: "مقدار گامای مانیتور را تعیین کنید.<br>با نوار لغزنده، خاکستری الگو را تغییر دهید تا تا حد امکان با پس‌زمینه یکی شود. مقدار نمایش‌داده‌شده همان گامای مانیتور شماست.",
            test13Title: "۱۳. زمان پاسخ",
            test13Desc1: "این تست عمدتاً برای مقایسه زمان پاسخ دو مانیتور است. سرعتی انتخاب کنید که خطوط واضح روی مستطیل‌ها ایجاد کند، اما همچنان بتوانید مستطیل‌ها را دنبال کنید. سپس فاصله بین مستطیل‌ها را تغییر دهید تا لبه پایین (خط) مستطیل راست با لبه پایین مستطیل چپ همپوشانی نداشته باشد. فاصله کمتر یعنی زمان پاسخ کوتاه‌تر. هنگام مقایسه چند مانیتور، سرعت یکسان انتخاب کنید.",
            test13Desc2: "همچنین می‌توانید اثر تنظیمات مانیتور مانند اوردرایو، نرخ تازه‌سازی و کاهش تاری را با این تست بسنجید.",
            alertBrowserZoom: "<b>بزرگ‌نمایی مرورگر فعال است</b><br>برای نتایج صحیح، بزرگ‌نمایی مرورگر را روی ۱۰۰٪ تنظیم کنید.<br>",
            alertDesktopZoom: "<b>بزرگ‌نمایی مرورگر یا دسکتاپ فعال است</b><br>برای نتایج صحیح، بزرگ‌نمایی دسکتاپ و مرورگر را روی ۱۰۰٪ تنظیم کنید.<br>",
            alertMobile: "<b>دستگاه موبایل شناسایی شد</b><br>این تست فقط برای مانیتورهای دسکتاپ مناسب است.",
            alertBrowserUpdate: "لطفاً مرورگر وب خود را به‌روزرسانی کنید.",
            alertNewWindow: "<h3>تست روی مانیتور دیگر</h3>این پنجره مرورگر را به مانیتور دیگر بکشید.",
            appleKeyZoom: "<span>کلید Apple+0</span>",
            pagenames: [
                "الگوی تست",
                "پیکسل‌های معیوب روی مشکی",
                "پیکسل‌های معیوب روی سفید",
                "پیکسل‌های معیوب روی قرمز",
                "پیکسل‌های معیوب روی سبز",
                "پیکسل‌های معیوب روی آبی",
                "یکنواختی",
                "فاصله رنگی",
                "گرادیان‌ها",
                "وضوح",
                "زاویه دید",
                "گاما",
                "زمان پاسخ"
            ]
        }
    };

    var colorLabels = {
        "000000": { en: "Black", fa: "مشکی" },
        "FFFFFF": { en: "White", fa: "سفید" },
        "404040": { en: "Gray (25 %)", fa: "خاکستری (۲۵٪)" },
        "808080": { en: "Gray (50 %)", fa: "خاکستری (۵۰٪)" },
        "C0C0C0": { en: "Gray (75 %)", fa: "خاکستری (۷۵٪)" },
        "004040": { en: "Cyan (25 %)", fa: "فیروزه‌ای (۲۵٪)" },
        "008080": { en: "Cyan (50 %)", fa: "فیروزه‌ای (۵۰٪)" },
        "00C0C0": { en: "Cyan (75 %)", fa: "فیروزه‌ای (۷۵٪)" },
        "00FFFF": { en: "Cyan", fa: "فیروزه‌ای" },
        "40FFFF": { en: "Cyan (bright)", fa: "فیروزه‌ای (روشن)" },
        "80FFFF": { en: "Cyan (pastel)", fa: "فیروزه‌ای (پاستلی)" },
        "400040": { en: "Magenta (25 %)", fa: "سرخابی (۲۵٪)" },
        "800080": { en: "Magenta (50 %)", fa: "سرخابی (۵۰٪)" },
        "C000C0": { en: "Magenta (75 %)", fa: "سرخابی (۷۵٪)" },
        "FF00FF": { en: "Magenta", fa: "سرخابی" },
        "FF40FF": { en: "Magenta (bright)", fa: "سرخابی (روشن)" },
        "FF80FF": { en: "Magenta (pastel)", fa: "سرخابی (پاستلی)" },
        "404000": { en: "Yellow (25 %)", fa: "زرد (۲۵٪)" },
        "808000": { en: "Yellow (50 %)", fa: "زرد (۵۰٪)" },
        "C0C000": { en: "Yellow (75 %)", fa: "زرد (۷۵٪)" },
        "FFFF00": { en: "Yellow", fa: "زرد" },
        "FFFF40": { en: "Yellow (bright)", fa: "زرد (روشن)" },
        "FFFF80": { en: "Yellow (pastel)", fa: "زرد (پاستلی)" },
        "400000": { en: "Red (25 %)", fa: "قرمز (۲۵٪)" },
        "800000": { en: "Red (50 %)", fa: "قرمز (۵۰٪)" },
        "C00000": { en: "Red (75 %)", fa: "قرمز (۷۵٪)" },
        "FF0000": { en: "Red", fa: "قرمز" },
        "FF4040": { en: "Red (bright)", fa: "قرمز (روشن)" },
        "FF8080": { en: "Red (pastel)", fa: "قرمز (پاستلی)" },
        "004000": { en: "Green (25 %)", fa: "سبز (۲۵٪)" },
        "008000": { en: "Green (50 %)", fa: "سبز (۵۰٪)" },
        "00C000": { en: "Green (75 %)", fa: "سبز (۷۵٪)" },
        "00FF00": { en: "Green", fa: "سبز" },
        "40FF40": { en: "Green (bright)", fa: "سبز (روشن)" },
        "80FF80": { en: "Green (pastel)", fa: "سبز (پاستلی)" },
        "000040": { en: "Blue (25 %)", fa: "آبی (۲۵٪)" },
        "000080": { en: "Blue (50 %)", fa: "آبی (۵۰٪)" },
        "0000C0": { en: "Blue (75 %)", fa: "آبی (۷۵٪)" },
        "0000FF": { en: "Blue", fa: "آبی" },
        "4040FF": { en: "Blue (bright)", fa: "آبی (روشن)" },
        "8080FF": { en: "Blue (pastel)", fa: "آبی (پاستلی)" }
    };

    var gradientColors = {
        FFFFFF: { en: "White", fa: "سفید" },
        "00FFFF": { en: "Cyan", fa: "فیروزه‌ای" },
        FF00FF: { en: "Magenta", fa: "سرخابی" },
        FFFF00: { en: "Yellow", fa: "زرد" },
        FF0000: { en: "Red", fa: "قرمز" },
        "00FF00": { en: "Green", fa: "سبز" },
        "0000FF": { en: "Blue", fa: "آبی" }
    };

    function t(key) {
        var pack = strings[currentLang] || strings.en;
        return pack[key] !== undefined ? pack[key] : strings.en[key];
    }

    function getLang() {
        return currentLang;
    }

    function readAx6Lang() {
        try {
            if (window.ax6 && ax6.prefs) return ax6.prefs.get().lang;
            var m = document.cookie.match(/(?:^|; )ax6=([^;]*)/);
            if (!m) return null;
            var j = JSON.parse(decodeURIComponent(m[1]));
            if (j.l === "fa" || j.l === "en") return j.l;
            if (j.lang === "fa" || j.lang === "en") return j.lang;
        } catch (e) {}
        return null;
    }

    function setLang(lang) {
        if (strings[lang]) {
            currentLang = lang;
            try {
                localStorage.setItem("monitor-lang", lang);
            } catch (e) {}
            if (window.ax6 && ax6.prefs && ax6.prefs.get().lang !== lang) {
                ax6.prefs.set({ lang: lang });
            }
        }
    }

    function loadSavedLang() {
        var fromAx6 = readAx6Lang();
        if (fromAx6 && strings[fromAx6]) {
            currentLang = fromAx6;
            return;
        }
        try {
            var saved = localStorage.getItem("monitor-lang");
            if (saved && strings[saved]) {
                currentLang = saved;
            }
        } catch (e) {}
    }

    function colorLabel(value) {
        var item = colorLabels[value.toUpperCase()];
        return item ? item[currentLang] || item.en : value;
    }

    function gradientColorLabel(value) {
        var item = gradientColors[value.toUpperCase()];
        return item ? item[currentLang] || item.en : value;
    }

    return {
        t: t,
        getLang: getLang,
        setLang: setLang,
        loadSavedLang: loadSavedLang,
        colorLabel: colorLabel,
        gradientColorLabel: gradientColorLabel
    };
})();