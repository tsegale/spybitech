/* ============================================================
   SPYBITECH PRODUCT CATALOGUE
   Selected lines from the TanDelta distribution pricelist (Oct 2026).
   Prices are quoted per order, so no prices are published here.

   Editing: add, remove or reorder objects in SPY_PRODUCTS.
   - cat   : one of the keys in SPY_CATEGORIES
   - tags  : used by the product rails on service pages (data-tags="...")
   - img   : product photo URL (or a local path such as assets/products/x.png)
   - fit   : "contain" for cut-out product shots, "cover" for photos
   - zoom  : optional scale for cut-outs with a lot of white space
   - kit   : optional second image, shown layered for bundles
   - price, promo, promoEnds, stock, poster : promotion pricing. The price,
     sale badge and advert only show until promoEnds, after which the
     product falls back to "request a quote" like the rest. Leave out
     promoEnds for an offer that runs while stock lasts.
   - vat   : 'incl' when the advertised price includes VAT (default excl.)
   - offerNote : short extra line shown with the price, e.g. free delivery
   - tag 'new' puts a product in the New in stock rails
   Run tools/fetch-product-images.js once to save every photo locally.
   ============================================================ */

window.SPY_CATEGORIES = {
  cctv:       { label: 'CCTV Cameras',        short: 'Cameras',     icon: 'ic-camera' },
  recorders:  { label: 'Recorders & Kits',    short: 'Recorders',   icon: 'ic-server' },
  alarms:     { label: 'Alarms & Intercom',   short: 'Alarms',      icon: 'ic-shield' },
  smarthome:  { label: 'EZVIZ Smart Home',    short: 'Smart Home',  icon: 'ic-home' },
  networking: { label: 'Switches & Routers',  short: 'Networking',  icon: 'ic-switch' },
  wifi:       { label: 'Wi-Fi & Mesh',        short: 'Wi-Fi',       icon: 'ic-wifi' },
  cabling:    { label: 'Cabling & Racks',     short: 'Cabling',     icon: 'ic-cable' },
  power:      { label: 'Solar & Power',       short: 'Power',       icon: 'ic-bolt' },
  computers:  { label: 'Computers & Displays', short: 'Computers',  icon: 'ic-monitor' },
  storage:    { label: 'Servers & Storage',   short: 'Storage',     icon: 'ic-server' },
  software:   { label: 'Software & Licences', short: 'Software',    icon: 'ic-disc' }
};

/* Current promotion. Offers without promoEnds run while stock lasts. */
window.SPY_PROMO = {
  key: 'nvs-kit',
  name: 'Special offer'
};

(function () {
  var HIK = 'https://assets.hikvision.com/prd/';
  var TP  = 'https://static.tp-link.com/';
  var EZ  = 'https://mfs.ezvizlife.com/';
  var PX  = function (id) { return 'https://images.pexels.com/photos/' + id + '/pexels-photo-' + id + '.jpeg?auto=compress&cs=tinysrgb&w=800'; };

  window.SPY_PRODUCTS = [
    /* ---------------- CURRENT OFFER ---------------- */
    {
      id: 'hik-nks424w02h', cat: 'recorders', brand: 'Hikvision', badge: 'Special offer',
      name: '4MP Wi-Fi NVS Kit, 2 Cameras',
      sku: 'NKS424W02H',
      tags: ['promo', 'kits', 'cameras', 'wireless', 'featured'],
      img: 'assets/products/hik-nvs-kit-4mp.webp', fit: 'contain',
      price: 'N$3,150.00', vat: 'incl', promo: 'nvs-kit', offerNote: 'Free delivery in Windhoek',
      poster: 'assets/promos/hik-nvs-kit-4mp.webp',
      blurb: 'A wireless CCTV kit for a home, shop or small office. The bullet and turret cameras connect to the recorder over Wi-Fi, so there is no network cable to run to each camera, and footage is saved in H.265 on a microSD card in the recorder.',
      specs: ['2 x 4MP cameras: 1 bullet, 1 turret', '2.8 mm fixed lens for a wide view', 'Wi-Fi link from cameras to recorder', 'H.265 video compression', 'Recorder takes a microSD card up to 512 GB', 'Free delivery in Windhoek']
    },

    /* ---------------- ON SALE (in stock, while stock lasts) ---------------- */
    {
      id: 'ezviz-hb8-solar', cat: 'smarthome', brand: 'EZVIZ', badge: 'Sale',
      name: 'HB8 Pan/Tilt Camera + Solar Panel',
      sku: 'CS-HB8, 2K+ (4MP)',
      tags: ['promo', 'sale', 'cameras', 'wireless', 'solar'],
      img: 'assets/products/ezviz-hb8-solar.webp', fit: 'contain', zoom: 0.92,
      price: 'N$2,699.90', stock: 'In stock', promo: 'sale',
      poster: 'assets/promos/ezviz-hb8-solar-sale.webp',
      blurb: 'A battery-powered pan and tilt Wi-Fi camera that charges from its own solar panel, so it can go almost anywhere outside with no cables to run. It turns to follow people as they move and sends alerts to your phone through the EZVIZ app.',
      specs: ['2K+ (4MP) resolution', 'Pan 340 degrees, tilt 65 degrees', 'AI human detection with auto-tracking', 'Colour night vision', '10,400 mAh battery, charged by the solar panel', 'Built-in 32 GB storage']
    },
    {
      id: 'tplink-mc200cm', cat: 'cabling', brand: 'TP-Link', badge: 'Sale',
      name: 'Gigabit Multi-Mode Media Converter',
      sku: 'MC200CM',
      tags: ['promo', 'sale', 'fibre', 'networking'],
      img: TP + 'upload/image-line/MC200CM_UN_5.20_overview_01_large_20250828070328g.jpg', fit: 'contain',
      gallery: [TP + 'upload/image-line/MC200CM_UN_5.20_overview_01_large_20250828070328g.jpg', TP + 'upload/image-line/MC200CM_UN_5.20_overview_02_large_20250828070343f.jpg'],
      price: 'N$799.90', stock: 'In stock', promo: 'sale',
      poster: 'assets/promos/tplink-mc200cm-sale.webp',
      blurb: 'Connects a copper Ethernet network to multi-mode fibre at gigabit speed, for linking buildings, floors or a server room over fibre. Plug and play, with no setup needed.',
      specs: ['1 x Gigabit RJ45 port', 'Duplex SC multi-mode fibre port', '1000BASE-SX, 850 nm', 'Up to 550 m over 50/125 micron fibre', 'Plug and play']
    },
    {
      id: 'tplink-wn881nd', cat: 'wifi', brand: 'TP-Link', badge: 'Sale',
      name: '300Mbps Wireless N PCIe Adapter',
      sku: 'TL-WN881ND',
      tags: ['promo', 'sale', 'adapters', 'computers'],
      img: TP + 'TL-WN881ND_UN_2.0_01_large_1507530821899a.jpg', fit: 'contain',
      gallery: [TP + 'TL-WN881ND_UN_2.0_01_large_1507530821899a.jpg', TP + 'TL-WN881ND_UN_2.0_02_large_1507531083072g.jpg'],
      price: 'N$289.90', stock: 'In stock', promo: 'sale',
      poster: 'assets/promos/tplink-wn881nd-sale.webp',
      blurb: 'Adds Wi-Fi to a desktop PC through a spare PCI Express slot, with two detachable antennas for a stronger, steadier signal.',
      specs: ['Up to 300 Mbps Wi-Fi (802.11n)', 'PCI Express x1 interface', '2 detachable 2 dBi antennas', 'WPA and WPA2 encryption, WPS button']
    },

    /* ---------------- NEW IN STOCK ---------------- */
    {
      id: 'dell-r470', cat: 'storage', brand: 'Dell', badge: 'New',
      name: 'PowerEdge R470 1U Rack Server',
      sku: '8 x 2.5", Xeon 16-core, 32GB, 1 x 480GB',
      tags: ['new', 'servers', 'storage', 'featured'],
      img: 'assets/products/dell-r470.webp', fit: 'contain',
      blurb: 'A compact 1U rack server for virtualisation, file storage, databases and business applications. It ships with a 16-core Intel Xeon processor, 32GB of memory and a 480GB drive, with room for eight 2.5 inch drives as you grow. We configure it and install it in your rack.',
      specs: ['1U rack mount', 'Intel Xeon 16-core processor', '32GB memory', '1 x 480GB drive installed', '8 x 2.5 inch drive bays', 'iDRAC remote management']
    },
    {
      id: 'hp-proone-440-g9', cat: 'computers', brand: 'HP', badge: 'New',
      name: 'ProOne 440 G9 24" All-in-One PC',
      sku: 'Core i7, 16GB, 1TB, Windows 11 Pro',
      tags: ['new', 'computers', 'desktops', 'all-in-one'],
      img: 'assets/products/hp-proone-440-g9.webp', fit: 'contain',
      blurb: 'A business all-in-one with the computer built into a 24 inch screen, so a desk needs only one power cable. Fast enough for everyday office work, accounting and video calls, with a pop-up webcam for privacy.',
      specs: ['24 inch Full HD display', 'Intel Core i7 processor', '16GB memory', '1TB storage', 'Windows 11 Pro', 'Pop-up webcam, keyboard and mouse']
    },
    {
      id: 'lenovo-slim3-r7', cat: 'computers', brand: 'Lenovo', badge: 'New',
      name: 'IdeaPad Slim 3 15.6" FHD Laptop',
      sku: 'Ryzen 7 5825U, 16GB, 512GB, Win 11 Home',
      tags: ['new', 'laptops', 'computers'],
      img: 'assets/products/lenovo-slim3-r7-grey.webp', fit: 'contain',
      blurb: 'A slim, light 15.6 inch laptop with a Ryzen 7 processor and 16GB of memory, so it stays quick with lots of browser tabs and apps open. Good for students, home offices and staff who work on the move.',
      specs: ['15.6 inch Full HD display', 'AMD Ryzen 7 5825U processor', '16GB memory', '512GB SSD', 'Windows 11 Home']
    },
    {
      id: 'ms-365-family', cat: 'software', brand: 'Microsoft', badge: 'New',
      name: 'Microsoft 365 Family Subscription',
      sku: 'ESD product key, digital delivery',
      tags: ['new', 'software', 'office'],
      img: 'assets/products/ms-365-family.webp', fit: 'contain',
      blurb: 'Word, Excel, PowerPoint and Outlook for the whole household, with OneDrive cloud storage for each person. Delivered as a digital product key, so there is no box to wait for, and we can set it up for you.',
      specs: ['For up to 6 people', 'Works on PC, Mac, tablet and phone', 'Word, Excel, PowerPoint and Outlook', '1TB OneDrive storage per person', 'Digital product key (ESD)']
    },
    {
      id: 'hpe-dl380-gen10', cat: 'storage', brand: 'HPE', badge: 'New',
      name: 'ProLiant DL380 Gen10 Server',
      sku: 'DL380 Gen10, 2U rack',
      tags: ['new', 'servers', 'storage', 'featured'],
      img: 'assets/products/hpe-dl380-gen10.webp', fit: 'contain',
      blurb: 'A 2U rack server for virtualisation, databases, file storage and backups. We configure the processors, memory and drives for your workload and install it in your rack.',
      specs: ['2U rack mount', 'Dual Intel Xeon Scalable sockets', 'Hot-plug small form factor drive bays', 'Redundant hot-plug power supplies', 'iLO 5 remote management', 'Configured to order']
    },
    {
      id: 'dell-1-2tb-sas', cat: 'storage', brand: 'Dell', badge: 'New',
      name: '1.2TB 10K SAS 12Gbps 2.5" Server Drive',
      sku: 'DP/N 0WXPCX, ST1200NM0088',
      tags: ['new', 'storage', 'drives', 'servers'],
      img: 'assets/products/dell-1-2tb-sas.webp', fit: 'cover',
      gallery: ['assets/products/dell-1-2tb-sas.webp', 'assets/products/dell-1-2tb-sas-batch.webp'],
      blurb: 'An enterprise 2.5 inch SAS drive for Dell PowerEdge servers and storage arrays, built to run around the clock.',
      specs: ['1.2 TB capacity', '10,000 rpm', 'SAS 12 Gb/s interface', '2.5 inch small form factor', 'Dell part number 0WXPCX']
    },
    {
      id: 'dell-4tb-sas', cat: 'storage', brand: 'Dell', badge: 'New',
      name: '4TB 7.2K SAS 12Gbps 3.5" Server Drive',
      sku: 'DP/N 05JH5X, ST4000NM0295',
      tags: ['new', 'storage', 'drives', 'servers'],
      img: 'assets/products/dell-4tb-sas.webp', fit: 'cover',
      blurb: 'A high capacity 3.5 inch SAS drive for Dell servers, NAS and backup storage, rated for 24/7 use.',
      specs: ['4 TB capacity', '7,200 rpm', 'SAS 12 Gb/s interface', '3.5 inch large form factor', 'Dell part number 05JH5X']
    },
    {
      id: 'hpe-4tb-sas', cat: 'storage', brand: 'HPE', badge: 'New',
      name: '4TB 7.2K SAS 12G 3.5" Midline Drive',
      sku: 'MB4000JVYZQ, P/N 846523-004',
      tags: ['new', 'storage', 'drives', 'servers'],
      img: 'assets/products/hpe-4tb-sas.webp', fit: 'cover',
      blurb: 'A 4 TB midline SAS drive for HPE ProLiant servers, for file shares, archives and backup volumes.',
      specs: ['4 TB capacity', '7,200 rpm midline', 'SAS 12 Gb/s interface', '3.5 inch large form factor', 'For HPE ProLiant servers']
    },
    {
      id: 'samsung-870evo-2tb', cat: 'storage', brand: 'Samsung', badge: 'New',
      name: '870 EVO 2TB SATA SSD',
      sku: 'MZ-77E2T0',
      tags: ['new', 'storage', 'drives', 'computers'],
      img: 'assets/products/samsung-870evo-2tb.webp', fit: 'cover',
      blurb: 'A fast, dependable 2.5 inch SSD that brings an older laptop or desktop back up to speed, or adds quick storage to a server.',
      specs: ['2 TB capacity', 'Up to 560 MB/s read, 530 MB/s write', 'SATA 6 Gb/s, 2.5 inch', 'Upgrade and data migration on request']
    },
    {
      id: 'ms-office-2021-pp', cat: 'software', brand: 'Microsoft', badge: 'New',
      name: 'Office Professional Plus 2021',
      sku: '1 PC licence, DVD and key card',
      tags: ['new', 'software', 'office'],
      img: 'assets/products/ms-office-2021-pp.webp', fit: 'cover',
      blurb: 'The Office 2021 desktop apps for one PC, with a one-time licence and no subscription. Supplied on DVD with a product key card, and we can install and activate it for you.',
      specs: ['Licence for 1 PC', 'Word, Excel, PowerPoint and Outlook', 'Access and Publisher included', 'DVD and product key card', 'Installation and activation on request']
    },
    {
      id: 'mini-pc', cat: 'computers', brand: 'Mini PC', badge: 'New',
      name: 'Compact Desktop Computer',
      sku: 'Specification on request',
      tags: ['new', 'computers', 'desktops'],
      img: 'assets/products/mini-pc-stand.webp', fit: 'contain', zoom: 0.94,
      gallery: ['assets/products/mini-pc-stand.webp', 'assets/products/mini-pc-flat.webp'],
      blurb: 'A small desktop for reception desks, point of sale, digital signage and everyday office work. It stands upright or lies flat and takes up very little desk space.',
      specs: ['Small form factor case', 'Stands upright or lies flat', 'Front USB 3.0 and USB 2.0 ports', 'Front audio jacks', 'Processor, memory and storage to your needs']
    },
    {
      id: 'tplink-mr100', cat: 'networking', brand: 'TP-Link', badge: 'New',
      name: '4G LTE Wi-Fi Router',
      sku: 'TL-MR100, N300',
      tags: ['new', 'routers', '4g', 'connectivity'],
      img: 'assets/products/tplink-4g-router.webp', fit: 'contain', zoom: 0.94,
      blurb: 'Insert a SIM card and share 4G internet over Wi-Fi. Good for sites without fibre, backup internet, events and temporary offices.',
      specs: ['Built-in 4G LTE, plug in a SIM card', '300 Mbps Wi-Fi on 2.4 GHz', 'Two detachable 4G antennas', 'LAN/WAN port for a fixed line']
    },

    /* ---------------- BLACK NOVEMBER (ENDED 30 NOV 2026) ---------------- */
    {
      id: 'bn-ideahub-s2', cat: 'computers', brand: 'Huawei', badge: 'Black November',
      name: 'IdeaHub S2 65" Interactive Display',
      sku: 'IdeaHub S2 65"',
      tags: ['displays', 'meeting', 'featured'],
      img: 'assets/products/huawei-ideahub-s2.webp', fit: 'contain',
      price: 'N$49,990.90', promo: 'black-november', promoEnds: '2026-11-30T23:59:59+02:00', stock: 'In stock',
      poster: 'assets/promos/bn-huawei-ideahub.webp',
      blurb: 'Create a smart office with a big screen. A 65 inch touchscreen for meetings, video calls, wireless screen sharing and whiteboarding, with a camera mounted on top.',
      specs: ['65 inch 4K touchscreen', 'Mounted camera for video calls', 'Wireless projection and whiteboard', 'Stand not included']
    },
    {
      id: 'bn-ideapad-slim3', cat: 'computers', brand: 'Lenovo', badge: 'Black November',
      name: 'IdeaPad Slim 3 15.6" Laptop',
      sku: 'Ryzen 5 5625U, 8GB, 512GB SSD',
      tags: ['laptops', 'computers'],
      img: 'assets/products/lenovo-slim3-blue.webp', fit: 'contain', zoom: 1.05,
      gallery: ['assets/products/lenovo-slim3-blue.webp', 'assets/products/lenovo-slim3-front.webp'],
      price: 'N$11,899.90', promo: 'black-november', promoEnds: '2026-11-30T23:59:59+02:00', stock: 'In stock',
      poster: 'assets/promos/bn-lenovo-ideapad.webp',
      blurb: 'A slim 15.6 inch business laptop with a Full HD screen, Ryzen 5 processor and fast SSD storage, ready with Windows 11 Pro.',
      specs: ['15.6 inch Full HD display', 'AMD Ryzen 5 5625U processor', '8GB RAM, 512GB SSD', 'Windows 11 Pro', 'USB ports']
    },
    {
      id: 'bn-rt-ax82u', cat: 'wifi', brand: 'ASUS', badge: 'Black November',
      name: 'RT-AX82U AX5400 Wi-Fi 6 Gaming Router',
      sku: 'RT-AX82U',
      tags: ['routers', 'wifi6', 'gaming'],
      img: 'assets/products/asus-rt-ax82u.webp', fit: 'contain',
      price: 'N$2,999.90', promo: 'black-november', promoEnds: '2026-11-30T23:59:59+02:00', stock: 'In stock',
      poster: 'assets/promos/bn-asus-router.webp',
      blurb: 'A dual band Wi-Fi 6 gaming router with gigabit ports, built for fast, stable connections at home or in a small office.',
      specs: ['AX5400 dual band Wi-Fi 6', 'Gigabit wired ports', 'Gaming router with RGB lighting', 'Wireless router for home and office']
    },
    {
      id: 'bn-winserver-2025', cat: 'software', brand: 'Microsoft', badge: 'Black November',
      name: 'Windows Server 2025 Standard',
      sku: '16 Core, 64-bit, DSP DVD',
      tags: ['software', 'servers'],
      img: 'assets/products/win-server-2025.webp', fit: 'contain', zoom: 0.92,
      price: 'N$18,999.90', promo: 'black-november', promoEnds: '2026-11-30T23:59:59+02:00', stock: 'In stock',
      poster: 'assets/promos/bn-windows-server.webp',
      blurb: 'Power your business and secure your infrastructure. A 16 core Windows Server 2025 Standard licence on DVD, installed and configured by our engineers if you need it.',
      specs: ['16 core licence', '64-bit', 'DSP DVD media', 'Installation and setup on request']
    },

    /* ---------------- CCTV CAMERAS ---------------- */
    {
      id: 'hik-1047g3', cat: 'cctv', brand: 'Hikvision', badge: 'Best seller',
      name: '4MP ColorVu 3.0 Bullet Camera',
      sku: 'DS-2CD1047G3-LIU',
      tags: ['cameras', 'colorvu', 'ip', 'featured'],
      img: HIK + 'normal/all/image/m000172317/main_mainview/DS-2CD10x7G2H-LIUF-筒机39-全彩双光-海康白-基线-左侧.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'Full-colour images at night, with Smart Hybrid Light that switches to white light only when someone is in frame.',
      specs: ['4MP resolution', 'Smart Hybrid Light up to 30 m', 'Built-in microphone', 'PoE powered, IP67 outdoor rated']
    },
    {
      id: 'hik-1347g2h', cat: 'cctv', brand: 'Hikvision',
      name: '4MP ColorVu Turret Camera',
      sku: 'DS-2CD1347G2H-LIU',
      tags: ['cameras', 'colorvu', 'ip', 'featured'],
      img: HIK + 'normal/all/image/m000108245/海螺51B-双光-基线-海康白-全彩-海外-右侧.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'A compact turret for entrances, reception areas and shop floors, with human and vehicle detection.',
      specs: ['4MP, 2.8 mm wide lens', 'Human and vehicle detection', 'Smart Hybrid Light', 'Built-in microphone']
    },
    {
      id: 'hik-1147g3', cat: 'cctv', brand: 'Hikvision',
      name: '4MP ColorVu 3.0 Dome Camera',
      sku: 'DS-2CD1147G3-LIU',
      tags: ['cameras', 'colorvu', 'ip'],
      img: HIK + 'normal/all/image/m000172318/双光半球61---基线---左侧-1.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'A discreet dome for ceilings and covered walkways that still records in colour after dark.',
      specs: ['4MP resolution', 'Smart Hybrid Light up to 30 m', 'Built-in audio', 'Indoor and covered outdoor use']
    },
    {
      id: 'hik-2ce16k0t', cat: 'cctv', brand: 'Hikvision', badge: 'Deterrent',
      name: '3K Turbo HD Bullet with Siren and Two-Way Audio',
      sku: 'DS-2CE16K0T-LXTS',
      tags: ['cameras', 'analogue', 'featured'],
      img: HIK + 'normal/all/image/m000147051/模拟筒机39.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'An analogue upgrade for existing DVR sites: it can talk back, sound a siren and flash a strobe at intruders.',
      specs: ['3K Turbo HD over coax', 'Two-way audio', 'Siren and strobe deterrence', 'Up to 20 m white light, 30 m IR']
    },
    {
      id: 'hik-cfsp4', cat: 'cctv', brand: 'Hikvision', badge: 'No power needed',
      name: '4MP Solar 4G Pan and Tilt Camera',
      sku: 'DS-2CFSP4/4G',
      tags: ['cameras', 'solar', '4g', 'featured'],
      img: HIK + 'normal/all/image/m000158571/main_mainview/PT24-AOV套装-基线-海康白-左侧1.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'Runs on its own solar panel and a 4G SIM, so farms, gates and building sites can be watched without cables.',
      specs: ['4MP pan and tilt', 'Integrated solar panel and battery', '4G SIM connectivity', 'View from the Hik-Connect app']
    },
    {
      id: 'hik-2de5425', cat: 'cctv', brand: 'Hikvision',
      name: '4MP 25x DarkFighter PTZ Camera',
      sku: 'DS-2DE5425IWG1-E',
      tags: ['cameras', 'ptz'],
      img: HIK + 'normal/all/image/m000077300/main_mainview/DS-2DE6C223,423,232-IW-DGLT-国内标配-S6-红外球10-4G-前脸加热-正视图.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'Pan, tilt and zoom across a whole yard or parking area from a single mounting point.',
      specs: ['4MP, 25x optical zoom', 'IR range up to 150 m', 'Wall bracket included', 'Outdoor rated']
    },

    /* ---------------- RECORDERS & KITS ---------------- */
    {
      id: 'hik-kit4', cat: 'recorders', brand: 'Hikvision', badge: 'Complete kit',
      name: 'ColorVu 4-Camera DVR Kit',
      sku: 'DS-J142I/E04HGHI-XD+4CAM',
      tags: ['kits', 'recorders', 'featured'],
      img: HIK + 'normal/all/image/m000058566/MB-238-P.png.thumb.1280.1280.png', fit: 'contain',
      kit: HIK + 'normal/all/image/m000147051/模拟筒机39.png.thumb.1280.1280.png',
      blurb: 'Everything a home or small shop needs in one box: a 4-channel recorder and four colour night vision cameras.',
      specs: ['4-channel H.265 DVR', '2 bullet and 2 turret cameras', '1080p Smart Hybrid Light', 'Installed and configured by us']
    },
    {
      id: 'hik-kit8', cat: 'recorders', brand: 'Hikvision', badge: 'Complete kit',
      name: 'ColorVu 6-Camera, 8-Channel DVR Kit',
      sku: 'DS-J142I/E08HGHI-XB+6CAM',
      tags: ['kits', 'recorders'],
      img: HIK + 'normal/all/image/m000058566/MB-238-P.png.thumb.1280.1280.png', fit: 'contain',
      kit: HIK + 'normal/all/image/m000108245/海螺51B-双光-基线-海康白-全彩-海外-右侧.png.thumb.1280.1280.png',
      blurb: 'Six cameras on an eight-channel recorder, leaving two channels free for the next phase.',
      specs: ['8-channel DVR', '3 bullet and 3 turret cameras', '1080p Smart Hybrid Light', 'Room to add two more cameras']
    },
    {
      id: 'hik-7604nxi', cat: 'recorders', brand: 'Hikvision',
      name: '4-Channel AcuSense PoE NVR',
      sku: 'DS-7604NXI-K1/4P',
      tags: ['recorders', 'nvr', 'storage'],
      img: HIK + 'normal/all/image/m000058880/MB-280-P.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'Powers and records up to four IP cameras over single network cables, with AcuSense false alarm filtering.',
      specs: ['4 PoE ports built in', '4K HDMI output', '1 SATA bay for surveillance storage', 'AcuSense human and vehicle filter']
    },
    {
      id: 'hik-7608nxi', cat: 'recorders', brand: 'Hikvision',
      name: '8-Channel AcuSense PoE NVR',
      sku: 'DS-7608NXI-K2/8P',
      tags: ['recorders', 'nvr', 'storage'],
      img: HIK + 'normal/all/image/m000148403/main_mainview/MB-343-RP.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'The workhorse recorder for offices and retail, with two drive bays for longer retention.',
      specs: ['8 PoE ports built in', '2 SATA bays', '4K HDMI output', 'Remote viewing on Hik-Connect']
    },
    {
      id: 'hik-7204hghi', cat: 'recorders', brand: 'Hikvision',
      name: '4-Channel Turbo HD DVR',
      sku: 'DS-7204HGHI-M1',
      tags: ['recorders', 'dvr', 'analogue'],
      img: HIK + 'normal/all/image/m000058566/MB-238-P.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'Keeps existing coax cabling in service while adding modern motion detection.',
      specs: ['4 analogue channels', 'Motion Detection 2.0', 'H.265 compression', '1 SATA bay']
    },

    /* ---------------- ALARMS & INTERCOM ---------------- */
    {
      id: 'hik-axpro', cat: 'alarms', brand: 'Hikvision', badge: 'Wireless',
      name: 'AX PRO Wireless Alarm Panel',
      sku: 'DS-PWA96-M2-WE',
      tags: ['alarms', 'featured'],
      img: HIK + 'public/all/image/m000052445/%E5%A4%9A%E8%B7%AFTransmitter-%E6%AD%A3%E9%9D%A2.png.thumb.1280.1280.png', fit: 'contain', zoom: 0.9,
      blurb: 'A wireless alarm that arms, disarms and alerts from your phone, and links to your Hikvision cameras.',
      specs: ['Up to 96 wireless zones', 'Wi-Fi and LAN', '868 MHz Tri-X wireless', 'Hik-Connect app control']
    },
    {
      id: 'hik-pir', cat: 'alarms', brand: 'Hikvision',
      name: 'AX PRO Wireless PIR Detector',
      sku: 'DS-PDP15P-EG2-WE',
      tags: ['alarms'],
      img: HIK + 'normal/all/image/m000109201/PIR探测器-正视图.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'Battery powered motion detector for the AX PRO system, with pet immunity so the dog does not set it off.',
      specs: ['15 m detection range', 'Pet immunity up to 30 kg', 'Battery powered', 'No wiring required']
    },
    {
      id: 'hik-kis602', cat: 'alarms', brand: 'Hikvision',
      name: 'IP Video Intercom Kit',
      sku: 'DS-KIS602',
      tags: ['alarms', 'intercom'],
      img: HIK + 'public/all/image/m000007934/%E5%A4%96%E8%A7%82%E5%9B%BE.png.thumb.1280.1280.png', fit: 'contain',
      blurb: 'See and speak to visitors at the gate from an indoor screen or your phone.',
      specs: ['Door station with camera', 'Indoor video monitor', 'Answer calls on your phone', 'Villa and house installs']
    },

    /* ---------------- EZVIZ SMART HOME ---------------- */
    {
      id: 'ez-h8c', cat: 'smarthome', brand: 'EZVIZ',
      name: 'H8c Outdoor Pan and Tilt Wi-Fi Camera',
      sku: 'CS-H8C (3MP)',
      tags: ['smarthome', 'cameras', 'featured'],
      img: EZ + '198c74d09cc8b089767366a34f5d8152.jpg', fit: 'contain', zoom: 1.5,
      blurb: 'Turns to follow movement around the yard and lets you talk through it from the app.',
      specs: ['3MP pan and tilt', 'Colour night vision', 'AI human detection and tracking', 'Two-way talk']
    },
    {
      id: 'ez-h6c', cat: 'smarthome', brand: 'EZVIZ',
      name: 'H6c Pan and Tilt Indoor Camera',
      sku: 'CS-H6C (1080p)',
      tags: ['smarthome', 'cameras'],
      img: EZ + '440cecf7c6f38e94c6827ab67a4e464b.jpg', fit: 'contain', zoom: 1.5,
      blurb: 'An easy indoor camera for homes and small offices, set up from your phone in minutes.',
      specs: ['1080p resolution', 'Pan and tilt coverage', 'Two-way talk', 'MicroSD or cloud recording']
    },
    {
      id: 'ez-h3', cat: 'smarthome', brand: 'EZVIZ',
      name: 'H3 Outdoor Smart Wi-Fi Camera',
      sku: 'CS-H3 (3MP)',
      tags: ['smarthome', 'cameras'],
      img: EZ + 'a4368ca4318b6cd5b7b3fe0fb0da23e3.jpg', fit: 'contain', zoom: 1.5,
      blurb: 'A weatherproof Wi-Fi camera that records in colour at night and recognises people.',
      specs: ['3MP, 2.8 mm lens', 'Colour night vision', 'AI human shape detection', 'IP67 weatherproof']
    },

    /* ---------------- SWITCHES & ROUTERS ---------------- */
    {
      id: 'tenda-sg108', cat: 'networking', brand: 'Tenda', badge: 'In our office package',
      name: '8-Port Gigabit Desktop Switch',
      sku: 'SG108',
      tags: ['switches', 'package', 'featured'],
      img: 'https://static.tenda.com.cn/tdeweb/UserFiles/Info/image/20240517/20240517163013_4973.png', fit: 'contain', zoom: 1.6,
      blurb: 'The switch we install in our small office network package: quiet, fanless and plug and play.',
      specs: ['8 gigabit ports', 'Plug and play', 'Fanless, silent operation', 'Compact desktop design']
    },
    {
      id: 'tl-sg1008p', cat: 'networking', brand: 'TP-Link',
      name: '8-Port Gigabit PoE Switch',
      sku: 'TL-SG1008P',
      tags: ['switches', 'poe', 'featured'],
      img: TP + 'TL-SG1008P_UN_3.0_01_1499779075717c.jpg', fit: 'contain', zoom: 1.15,
      blurb: 'Powers IP cameras, phones and access points over the network cable, so no extra power points are needed.',
      specs: ['8 gigabit ports', '4 PoE ports', 'Metal casing', 'Ideal for CCTV and Wi-Fi']
    },
    {
      id: 'tl-er605', cat: 'networking', brand: 'TP-Link',
      name: 'Omada ER605 Multi-WAN VPN Router',
      sku: 'ER605',
      tags: ['routers', 'firewalls', 'featured'],
      img: TP + 'ER605_UN_1.0_01_large_1609983075737k.jpg', fit: 'contain',
      blurb: 'Combines two internet lines for failover, and links branches with secure VPN tunnels.',
      specs: ['Up to 4 WAN ports', 'Load balancing and failover', 'IPsec and OpenVPN', 'Omada cloud management']
    },
    {
      id: 'ucg-ultra', cat: 'networking', brand: 'Ubiquiti',
      name: 'UniFi Cloud Gateway Ultra',
      sku: 'UCG-Ultra',
      tags: ['routers', 'firewalls'],
      img: 'https://cdn.ecomm.ui.com/products/8d2d9e4b-89f3-49a1-9c17-5d774c0067b4/2e179331-f85a-4bc9-bf3e-d00192522732.png', fit: 'contain', zoom: 1.35,
      blurb: 'A compact gateway with the UniFi controller built in, for offices that want one dashboard for everything.',
      specs: ['Multi-WAN gateway', 'Built-in UniFi controller', 'Firewall and VPN', 'Manage from web or app']
    },
    {
      id: 'hap-ac2', cat: 'networking', brand: 'MikroTik',
      name: 'hAP ac2 Dual-Band Router',
      sku: 'RBD52G-5HACD2HND-TC',
      tags: ['routers'],
      img: 'https://cdn.mikrotik.com/web-assets/rb_images/1468_lg.webp', fit: 'contain',
      blurb: 'A RouterOS router for businesses that need proper firewall rules and bandwidth control.',
      specs: ['5 gigabit ports', 'Dual-band Wi-Fi', 'RouterOS licence included', 'Firewall, VPN and QoS']
    },
    {
      id: 'mr600', cat: 'networking', brand: 'TP-Link',
      name: 'Archer MR600 4G+ Router',
      sku: 'Archer MR600',
      tags: ['routers', '4g', 'connectivity'],
      img: TP + 'Archer-MR600_EU_1.0_01_large_1555490401807r.jpg', fit: 'contain',
      blurb: 'Insert a SIM and share 4G internet over Wi-Fi, ideal where fibre has not arrived yet.',
      specs: ['4G+ Cat6 SIM slot', 'AC1200 dual-band Wi-Fi', 'Gigabit LAN ports', 'External antennas']
    },

    /* ---------------- WI-FI & MESH ---------------- */
    {
      id: 'tl-eap610', cat: 'wifi', brand: 'TP-Link', badge: 'Wi-Fi 6',
      name: 'Omada AX1800 Wi-Fi 6 Ceiling Access Point',
      sku: 'EAP610',
      tags: ['wifi', 'connectivity', 'featured'],
      img: TP + 'upload/image-line/EAP613_UN_2.0_overview_01_large_20250902082823e.jpg', fit: 'contain',
      blurb: 'Ceiling-mounted Wi-Fi that covers open-plan offices, classrooms and guesthouses evenly.',
      specs: ['Wi-Fi 6, AX1800 dual-band', 'PoE powered', 'Seamless roaming', 'Omada cloud management']
    },
    {
      id: 'u7-lite', cat: 'wifi', brand: 'Ubiquiti', badge: 'Wi-Fi 7',
      name: 'UniFi U7 Lite Access Point',
      sku: 'U7-Lite',
      tags: ['wifi', 'connectivity'],
      img: 'https://cdn.ecomm.ui.com/products/253cc208-4b09-4b2e-9d1a-7aa1e8f93507/49241c96-878f-4e40-8541-c2e89c1c5e6e.png', fit: 'contain',
      blurb: 'Compact Wi-Fi 7 access point with a 2.5 GbE uplink, managed from the UniFi app.',
      specs: ['Wi-Fi 7 dual-band', '2.5 GbE uplink', 'PoE powered', 'UniFi managed']
    },
    {
      id: 'deco-m4', cat: 'wifi', brand: 'TP-Link',
      name: 'Deco M4 Whole-Home Mesh Wi-Fi (3-Pack)',
      sku: 'Deco M4 (3-pack)',
      tags: ['wifi', 'connectivity', 'home'],
      img: TP + 'Deco_M4_01_large_1541464898544r.jpg', fit: 'contain',
      blurb: 'Three units that work as one network, so Wi-Fi reaches the back rooms of a house or small office.',
      specs: ['AC1200 dual-band mesh', 'Up to 100 devices', 'One network name', 'Set up with the Deco app']
    },

    /* ---------------- CABLING & RACKS ---------------- */
    {
      id: 'cat6-cca-100', cat: 'cabling', brand: 'UltraLAN', badge: 'In our office package',
      name: 'CAT6 UTP Solid LAN Cable, 100 m',
      sku: 'CAB-UTP6CCA-100I',
      tags: ['cabling', 'package'],
      img: PX(5480781), fit: 'cover',
      blurb: 'Grey CAT6 solid cable for in-wall and trunking runs, the cable we use in our office package.',
      specs: ['CAT6 UTP, solid core', '100 m roll', 'Grey PVC jacket', 'Gigabit rated']
    },
    {
      id: 'cat6-bc-305', cat: 'cabling', brand: 'UltraLAN',
      name: 'CAT6 Bare Copper LAN Cable, 305 m Box',
      sku: 'CAB-UTP6BC-305I',
      tags: ['cabling'],
      img: PX(5073493), fit: 'cover',
      blurb: 'Pure copper CAT6 for larger installs and PoE camera runs where voltage drop matters.',
      specs: ['CAT6 UTP, bare copper', '305 m pull box', 'Better PoE performance', 'Tested and certified on install']
    },
    {
      id: 'patch-24', cat: 'cabling', brand: 'UltraLAN',
      name: 'CAT6 24-Port Patch Panel',
      sku: 'CAB-PPC624',
      tags: ['cabling', 'racks'],
      img: PX(4330787), fit: 'cover',
      blurb: 'Terminates every cable run neatly in the cabinet, labelled so each port can be traced.',
      specs: ['24 CAT6 ports', '19 inch, 1U', 'Rear cable management', 'Labelled on install']
    },
    {
      id: 'faceplate', cat: 'cabling', brand: 'UltraLAN', badge: 'In our office package',
      name: 'RJ45 Faceplate and Keystone Jack',
      sku: 'CAB-KSFP115X70-1 / CAB-KJC690',
      tags: ['cabling', 'package'],
      img: PX(2425567), fit: 'cover',
      blurb: 'The wall point your desks plug into, finished flush on the wall or in trunking.',
      specs: ['Single or double port', 'CAT6 keystone jack', 'Flush or surface mount', 'Labelled per point']
    },
    {
      id: 'wall-6u', cat: 'cabling', brand: 'UltraLAN', badge: 'In our office package',
      name: '6U Wall-Mount Server Cabinet',
      sku: 'CAB-C-64506WMF',
      tags: ['racks', 'package', 'cabling'],
      img: PX(6466141), fit: 'cover',
      blurb: 'Lockable wall cabinet for the switch, patch panel and router in a small office.',
      specs: ['6U, 19 inch', 'Lockable front door', 'Wall mounted', 'Room for switch and patch panel']
    },
    {
      id: 'rack-42u', cat: 'cabling', brand: 'UltraLAN',
      name: '42U Free-Standing Server Cabinet',
      sku: 'CAB-C-61042FSU',
      tags: ['racks', 'servers'],
      img: PX(5408005), fit: 'cover',
      blurb: 'Full-height cabinet for server rooms, with depth for rack servers and UPS units.',
      specs: ['42U, 19 inch', '1 m deep', 'Free standing', 'Vented, lockable doors']
    },
    {
      id: 'fibre', cat: 'cabling', brand: 'Various',
      name: 'Fibre Patch Leads and Media Converters',
      sku: 'Fibre range',
      tags: ['cabling', 'fibre'],
      img: PX(4682189), fit: 'cover',
      blurb: 'Single-mode and multi-mode leads, pigtails and converters for building-to-building links.',
      specs: ['Single and multi-mode', 'SC and LC connectors', 'Copper to fibre converters', 'Spliced and tested on site']
    },

    /* ---------------- SOLAR & POWER ---------------- */
    {
      id: 'victron-mppt', cat: 'power', brand: 'Victron Energy',
      name: 'SmartSolar MPPT 75/15 Charge Controller',
      sku: 'SmartSolar MPPT 75/15',
      tags: ['power', 'solar'],
      img: 'https://www.victronenergy.com/upload/products/smartsolar%20MPPT%2075%2015.png', fit: 'contain',
      blurb: 'Charges the battery from a solar panel to keep cameras, routers and gate equipment running.',
      specs: ['12/24 V, 15 A', 'Bluetooth monitoring', 'MPPT efficiency', 'For CCTV and network backup']
    },
    {
      id: 'pv-330', cat: 'power', brand: 'Various',
      name: '330W Solar Panel, 72 Cell',
      sku: 'PV-330',
      tags: ['power', 'solar'],
      img: PX(356049), fit: 'cover',
      blurb: 'Powers remote cameras and network gear where there is no reliable mains supply.',
      specs: ['330 W output', '72 cell panel', 'Mounting brackets available', 'Pairs with MPPT controllers']
    }
  ];
})();
