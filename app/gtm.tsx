import Script from "next/script";

const ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-KRZQQQ59";

// Hanya dipasang di halaman publik (login, privacy, 404). Jangan dipakai di "/".
export default function Gtm() {
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtm.js?id=${ID}`} strategy="afterInteractive" />
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${ID}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} title="Google Tag Manager" />
      </noscript>
    </>
  );
}
