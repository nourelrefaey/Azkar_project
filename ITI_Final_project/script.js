document.addEventListener('DOMContentLoaded', () => {

    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const parent = btn.closest('.zekr-item');
            if (!parent) return;
            const textEl = parent.querySelector('.zekr-text');
            if (!textEl) return;
            copyText(textEl.innerText.trim());
        });
    });


    window.showToast = (msg = 'copied ✔') => {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.innerText = msg;
        toast.style.display = 'block';
        toast.style.opacity = '1';
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.style.display = 'none', 300);
        }, 1100);
    };


    if (document.getElementById('counter')) {
        initTasbeeh();
    }
});


function copyText(text) {
    if (!navigator.clipboard) {
        const ta = document.createElement('textarea');
        ta.value = text;

        ta.style.position = 'fixed';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) { console.error(e); }
        ta.remove();
        showToast();
        return;
    }
    navigator.clipboard.writeText(text).then(() => {
        showToast();
    }).catch(() => {
        showToast('copied ✔');
    });
}


function initTasbeeh() {

    let count = 0;


    const counterEl = document.getElementById('counter');
    const incBtn = document.getElementById('incBtn');
    const decBtn = document.getElementById('decBtn');
    const resetBtn = document.getElementById('resetBtn');

    let phraseEls = Array.from(document.querySelectorAll('.zekr-item'))
        .filter(el => el.querySelector('.zekr-text'));


    let currentIndex = 0;


    function setActivePhrase(idx) {
        currentIndex = idx;

        phraseEls.forEach((el, i) => {
            el.classList.toggle('active-phrase', i === idx);
            el.style.cursor = 'pointer';
        });

        count = 0;
        renderCount();

        phraseEls[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }


    function renderCount() {
        if (counterEl) counterEl.innerText = count;
    }


    phraseEls.forEach((el, idx) => {
        el.addEventListener('click', (e) => {
            if (e.target.closest('.copy-btn')) return;
            setActivePhrase(idx);
        });
    });


    if (phraseEls.length > 0) {
        setActivePhrase(0);
    } else {

        currentIndex = -1;
    }


    if (incBtn) incBtn.addEventListener('click', () => { count++; renderCount(); });
    if (decBtn) decBtn.addEventListener('click', () => { count = Math.max(0, count - 1); renderCount(); });
    if (resetBtn) resetBtn.addEventListener('click', () => {
        if (confirm(' DO YOU WANT TO RESET THE COUNTER ?')) {
            count = 0;
            renderCount();
            showToast('COUNTER RESETED ✔');
        }
    });


    renderCount();
}
