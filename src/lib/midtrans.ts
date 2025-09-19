interface SnapCallbacks {
  onSuccess?: (result: any) => void;
  onPending?: (result: any) => void;
  onError?: (result: any) => void;
  onClose?: () => void;
}

declare global {
  interface Window {
    snap: {
      pay: (token: string, callbacks: SnapCallbacks) => void;
    };
  }
}

export const loadSnapScript = (clientKey: string): void => {
  const scriptId = 'midtrans-snap-script';
  if (document.getElementById(scriptId)) {
    return; // Script sudah ada
  }
  const script = document.createElement('script');
  script.id = scriptId;
  script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
  script.setAttribute('data-client-key', clientKey);
  document.head.appendChild(script);
};

export const payWithSnap = (snapToken: string, callbacks: SnapCallbacks): void => {
  if (window.snap) {
    window.snap.pay(snapToken, callbacks);
  } else {
    console.error("Snap.js is not loaded yet.");
    alert("Gagal memuat popup pembayaran. Silakan coba lagi.");
  }
};
