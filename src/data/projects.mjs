export const projects=[
{id:'freetrove',name:'FreeTrove',category:'Web',icon:'▦',description:'Discover free resources for developers and creators.',url:'https://freetrove.pages.dev/',status:'Live site'},
{id:'billbug',name:'BillBug',category:'Utility',icon:'▤',description:'Create an invoice in your browser, check GST totals, then download a PDF or print.',url:'https://billbug.pages.dev/',actionLabel:'Open BillBug',sourceUrl:'https://github.com/pixelgig/BillBug',status:'Live site'},
{id:'memoir',name:'Memoir',category:'AI',icon:'◇',description:'Exploring self-hosted memory for AI workflows.',status:'Planned'},
{id:'phantomos',name:'PhantomOS',category:'System',icon:'▣',description:'Monitor Wi-Fi signal strength and hardware status on an ESP8266.',url:'https://github.com/pixelgig/PhantomOS',status:'Repository'},
{id:'pdf-lab',name:'PDF Lab',category:'Utility',icon:'▧',description:'Privacy-first, browser-native OCR and PDF editing.',status:'Planned'},
{id:'upi-qr',name:'UPI QR Generator',category:'Utility',icon:'▩',description:'A practical QR code utility.',url:'https://github.com/pixelgig/UPI-Qr-Generator',status:'Repository'},
{id:'gst-desk',name:'GST Desk',category:'Utility',icon:'▥',description:'Explore GST workflows built with Cloudflare Workers and D1.',url:'https://github.com/pixelgig/gst-desk',status:'Repository'},
{id:'tldc',name:'The Loyal Dryclean',category:'Web',icon:'✦',description:'A garment-care business website.',url:'https://tldc.pages.dev/',sourceUrl:'https://github.com/pixelgig/tldc',status:'Live site'}
];
export const profile={name:'PixelGig',tagline:'Small pixels. Big possibilities.',bio:'Independent developer. Open-source enthusiast. Building practical tools and exploring the digital world.',github:'https://github.com/pixelgig'};
export const projectDetails={
freetrove:{summary:'A directory for discovering free resources and tools for developers and creators.',features:['Resource discovery and browsing','Public web directory','Free-resource focus'],stack:[],limits:['Availability and free-tier terms of third-party services may change.'],next:['Keep catalog links and source information current.']},
billbug:{summary:'A browser-first invoice studio built on Billy. Create an invoice, review local GST totals, then download or print without a mandatory account.',features:['Original invoice layouts and adapted color presets','Local GST checks','One active draft stored in the browser','Download PDF or print with the browser'],stack:['Billy foundation','Bun','Static web application'],limits:['Clearing browser storage can remove the draft.','Download PDF saves a raster preview; browser print can produce selectable text.','GST checks do not verify registration or certify invoices.','Imported template references are not fully ported.'],next:['Expand template coverage and test invoice rendering.'],repo:'BillBug',docs:'https://github.com/pixelgig/BillBug#readme'},
memoir:{summary:'Planned open-source, self-hosted alternative for AI memory workflows.',features:['Planned memory storage and retrieval','Planned web AI and coding-agent integrations','Privacy-first self-hosting design'],stack:[],limits:['Planning stage; implementation and integrations are not verified.'],next:['Validate the MVP architecture and retrieval approach.']},
phantomos:{summary:'Local-first ESP8266 Wi-Fi diagnostics toolkit for NodeMCU ESP8266. Alpha development release, not hardware-validated firmware.',features:['Embedded local dashboard','On-demand 2.4 GHz Wi-Fi discovery and signal strength','Hardware status and CSV export','Offline browser preview with labelled example data'],stack:['ESP8266','PlatformIO','LittleFS'],limits:['Physical-device validation pending.','Single-radio scans may briefly interrupt the dashboard.','No unsupported radio hardware emulation.'],next:['Complete physical hardware validation and reliability tests.'],repo:'PhantomOS',docs:'https://github.com/pixelgig/PhantomOS#readme'},
'pdf-lab':{summary:'Planned browser-native OCR and PDF editor with selective, on-demand OCR.',features:['Planned native text editing','Planned selectable-region OCR','Planned searchable PDF export'],stack:[],limits:['Prototype and font-fidelity validation pending.','Scanned text reconstruction may be approximate.'],next:['Validate PDF editing and OCR prototypes before promising fidelity.']},
'upi-qr':{summary:'A utility repository for UPI QR codes.',features:['UPI QR code utility'],stack:[],limits:['Detailed feature documentation was not available in the retrieved README.'],next:['Document behavior and verify a live demo.'],repo:'UPI-Qr-Generator'},
'gst-desk':{summary:'GST-related online software. The public source repository contains sanitized snapshots of an existing application.',features:['GST workflow software','Public migration and development documentation'],stack:['Cloudflare Workers','Cloudflare D1'],limits:['The public snapshots are not a production database backup.','Repository changes do not automatically deploy the live application.'],next:['Maintain safe documentation and validate changes in staging.'],repo:'gst-desk',docs:'https://github.com/pixelgig/gst-desk#readme'},
tldc:{summary:'Public-facing website for The Loyal Dryclean garment-care business.',features:['Business website and service information','Separate owner-register project'],stack:[],limits:['Private business workflows are outside the public showcase.'],next:['Maintain accurate public business information.'],repo:'tldc'}
};

// Additional public repositories share the same card, search and detail routes.
const repositories = [
  ['Wabe','Wabe','Android','◉','Control an LG webOS TV from Android over local Wi-Fi.','Pair a TV, use the touchpad or wake a compatible TV from standby.', 'Alpha'],
  ['PixFiles','PixFiles','Android','▤','Browse and manage files on ARM64 phones running Android 11 or newer.','The preview is available as a sideloadable APK.', 'Preview'],
  ['PixKey','PixKey','Android','⚿','Manage API keys and track provider quotas on Android.','Encrypt credentials on the device and try providers in a chat playground.'],
  ['webos-iptv-player','Bankai','TV','▣','Play IPTV channels and browse anime on LG webOS TVs.','Load an M3U playlist for live TV. Fork of lennylxx/webos-iptv-player.', 'Fork'],
  ['plx-native','PLX Native','TV','▷','An unofficial Plex client for LG webOS TVs.','Native playback for Plex libraries with early Samsung Tizen support.'],
  ['Netmirror','NetMirror','Media','◫','A media player project based on the work of smartworldarafath.','Browse the repository for platform builds and playback options.'],
  ['shipping-label-tool','Shipping Label Tool','Utility','▧','Resize courier labels and arrange them on A4 paper.','Prepare shipping labels directly in the browser.'],
  ['Weather-App','Weather App','Web','☼','Look up current weather by location.','Search for a place and view its current conditions.'],
  ['pixelgig','PixelGig','Web','▦','The source for this portfolio and its project directory.','Explore the Astro pages, searchable catalog and interactive terminal.'],
  ['nividhi-storefront','NIVIDHI Storefront','Web','▥','Browse the NIVIDHI product catalog.','The storefront loads product information from Google Sheets.'],
  ['aash','Aash Logistics','Web','⇄','A website for Aash Logistics.','Explore the logistics company’s web presence.'],
  ['MaaKamlaPackersMovers','Maa Kamla Packers & Movers','Web','▣','A website for packing and moving services.','Includes company information, FAQs and contact pages.'],
  ['Valentine','Valentine','Web','♡','A Valentine-themed web project.','Explore the HTML and image assets behind the page.'],
  ['IndianSeclist','IndianSeclist','Data','≡','A collection of Indian-themed words.','Browse vocabulary drawn from Indian culture and language.'],
  ['aniversary','aniversary','Other','○','An empty repository on GitHub.',null,'Empty'],
  ['RuleRoute','RuleRoute','Other','○','An empty repository on GitHub.',null,'Empty']
];

for (const [repo,name,category,icon,description,feature,status='Repository'] of repositories) {
  const id = repo.toLowerCase();
  projects.push({id,name,category,icon,description,status,url:profile.github+'/'+repo,actionLabel:'GitHub ↗'});
  projectDetails[id] = {repo,features:feature ? [feature] : ['No files have been published yet.']};
}
