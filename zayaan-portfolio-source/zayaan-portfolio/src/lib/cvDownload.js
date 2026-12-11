// On a normal web host, every "Download CV" link is a plain <a download> and works natively.
// When the site runs inside a Claude artifact frame (where <a download> is blocked),
// this hands the file to the frame's `downloads` capability instead.

let cached;

function toast(text) {
  const el = document.createElement('div');
  el.setAttribute('role', 'status');
  el.textContent = text;
  el.style.cssText =
    'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:100;max-width:90vw;' +
    'background:#FFD400;color:#0B0B0B;padding:12px 18px;border-radius:999px;font:600 14px/1.3 inherit;' +
    'box-shadow:0 8px 30px rgba(0,0,0,.4)';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4200);
}

async function saveViaFrame(href, filename) {
  const downloads = await window.claude.use('downloads');
  if (!downloads) {
    toast('Downloads are off in this preview. Open the site in a browser to save the CV.');
    return;
  }
  try {
    if (!cached) cached = await (await fetch(href)).blob();
    await downloads.save({ filename, data: cached });
  } catch (err) {
    if (err?.code === 'declined') return;
    toast('The CV could not be saved here. Try again, or open the site in a browser.');
  }
}

export function installCvDownload() {
  document.addEventListener(
    'click',
    (e) => {
      const a = e.target.closest?.('a[download]');
      if (!a || typeof window.claude?.use !== 'function') return; // native download path
      e.preventDefault();
      saveViaFrame(a.getAttribute('href'), a.getAttribute('download') || 'CV.pdf');
    },
    true,
  );
}
