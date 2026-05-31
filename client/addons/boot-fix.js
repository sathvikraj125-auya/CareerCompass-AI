(() => {
    if (window.__ccai_boot_fix_loaded) return;
    window.__ccai_boot_fix_loaded = true;

    const NativeMutationObserver = window.MutationObserver;

    if (!NativeMutationObserver) return;

    class SafeMutationObserver extends NativeMutationObserver {
        constructor(callback) {
            let locked = false;

            super((mutations, observer) => {
                if (locked) return;
                locked = true;

                try {
                    callback(mutations, observer);
                } finally {
                    queueMicrotask(() => {
                        locked = false;
                    });
                }
            });
        }
    }

    window.MutationObserver = SafeMutationObserver;
})();