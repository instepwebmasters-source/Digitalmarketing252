import './globals.css'
import LayoutClient from './LayoutClient'
import Script from 'next/script' // यहाँ हमने Next.js का Script इम्पोर्ट किया है

export const metadata = {
  title: 'Digital Marketing | Portfolio',
  description: 'Digital Marketing Expert',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* फेसबुक पिक्सेल कोड - Next.js तरीके से */}
        <Script id="fb-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '1616446812801723');
            fbq('track', 'PageView');
          `}
        </Script>
        
        {/* नो-स्क्रिप्ट फॉलबैक - स्टाइल ऑब्जेक्ट को React फॉर्मेट में बदला है */}
        <noscript>
          <img 
            height="1" 
            width="1" 
            style={{ display: 'none' }} 
            src="https://www.facebook.com/tr?id=1616446812801723&ev=PageView&noscript=1"
            alt="facebook pixel"
          />
        </noscript>

        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
      </head>
      <body>
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  )
}