// Starts the calculator, and shows how far it is until its window opens.
(async () => {
    const cover = document.getElementById('cover');
    const status = document.getElementById('status');
    const display = document.getElementById('display');

    for (const choice of document.getElementsByName('theme')) {
        choice.checked = choice.value === theme;
        choice.addEventListener('change', () => {
            localStorage.setItem('theme', choice.value);
            location.reload(); // The calculator reads its colours when it starts.
        });
    }

    const failed = () => (status.textContent = 'Java can’t start in this browser. The source code link has the calculator to download.');
    if (typeof cheerpjInit !== 'function') return failed();

    // The parts of Java that the calculator needs to open its window, from cjGetRuntimeResources().
    const preloadResources = {
        '/lt/8/jre/lib/rt.jar': [0, 131072, 9699328, 11010048, 11403264, 12189696, 12320768, 12451840, 13369344, 13631488, 13762560, 14024704, 14548992, 14942208, 15204352, 15335424, 15466496, 15597568, 15990784, 16121856, 16252928, 16384000, 16777216, 16908288, 17039360, 17563648, 17694720, 17825792, 18219008, 18612224, 18743296, 18874368, 19005440, 19136512, 20840448, 21233664, 21364736, 26869760],
        '/lt/etc/users': [0, 131072],
        '/lt/8/jre/lib/cheerpj-awt.jar': [0, 131072],
        '/lt/8/lib/ext/meta-index': [0, 131072],
        '/lt/8/jre/lib/jsse.jar': [0, 131072, 786432, 917504],
        '/lt/8/jre/lib/jce.jar': [0, 131072],
        '/lt/8/jre/lib/charsets.jar': [0, 131072, 1703936, 1835008],
        '/lt/8/jre/lib/resources.jar': [0, 131072, 917504, 1179648],
        '/lt/8/jre/lib/javaws.jar': [0, 131072, 1441792, 1703936],
        '/lt/8/jre/lib/meta-index': [0, 131072],
        '/lt/etc/resolv.conf': [0, 131072],
        '/lt/8/lib/security/java.security': [0, 131072],
        '/lt/fc/fonts/fonts.conf': [0, 131072],
        '/lt/fc/cache/e21edda6a7db77f35ca341e0c3cb2a22-le32d8.cache-7': [0, 131072],
        '/lt/fc/ttf/LiberationSans-Bold.ttf': [0, 393216],
    };

    const opened = new MutationObserver(() => {
        if (!display.querySelector('.cjWindow canvas')) return;
        opened.disconnect();
        // The window is there a moment before its keys are.
        setTimeout(() => (cover.hidden = true), 400);
    });
    opened.observe(display, { childList: true, subtree: true });

    try {
        await cheerpjInit({
            status: 'none',
            preloadResources,
            preloadProgress: (done, total) => {
                status.textContent = done < total ? `Loading Java, ${Math.round((100 * done) / total)}%` : 'Opening the calculator';
            },
        });
        cheerpjCreateDisplay(602, 902, display);
        const folder = location.pathname.replace(/[^/]*$/, '');
        await cheerpjRunMain('ScientificCalculator', `/app${folder}ScientificCalculator.jar`, dark ? 'dark' : 'light');
    } catch (error) {
        console.error(error);
        failed();
    }
})();
