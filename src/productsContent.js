import { PrinterCheck } from "lucide";

const products = [
    {
        id: 1,
        title: "ROG Matrix Platinum GeForce RTX™ 5090 - ASUS Graphics Cards 30th Anniversary Edition",
        price: 999.90,
        category: "Graphic Card",
        description:" ROG-MATRIX-RTX5090-P32G-30TH ROG Matrix GeForce RTX™ 5090 - ASUS Graphics Cards 30th Anniversary Edition - Unleashing next-level gaming and thermal performance, drawing on a legacy of innovation to shatter records",
        image:"/src/assets/imgs/GPU/5090.jpg"

    },
    {
        id:2,
        title:"ROG Astral GeForce RTX™ 5080 16GB GDDR7 OC HATSUNE MIKU EDITION",
        price:900,
        category:"Graphic Card",
        description:"ROG-ASTRAL-RTX5080-O16G-MIKU ROG ASTRAL RTX5080 16GB GDDR7 OC HATSUNE MIKU EDITION - quad-fan graphics card delivering unprecedented airflow and air pressure for optimal cooling performance",
        image:"/src/assets/imgs/GPU/5070.png",
    },
    {
        id:3,
        title:"ASUS Dual GeForce RTX™ 5070 12GB GDDR7 OC Edition",
        price:900,
        category:"Graphic Card",
        description:"ASUS Dual GeForce RTX™ 5070 12GB GDDR7 OC Edition with two powerful Axial-tech fans and a compact dual-fan design for broad compatibility",
        image:"/src/assets/imgs/GPU/5070-dual-fan.png",
    },
    {
        id:4,
        title:"ASUS Dual GeForce RTX™ 5060 Ti 16GB GDDR7 White OC Edition",
        price:900,
        category:"Graphic Card",
        description:"ASUS Dual GeForce RTX™ 5060 Ti 16GB GDDR7 White OC Edition with two powerful Axial-tech fans and a 2.5-slot design for broad compatibility",
        image:"/src/assets/imgs/GPU/5060.png",
    },
    {
        id:5,
        title:"ASUS Gaming K16",
        price: 9299000,
        category:"Laptop",
        description:"Bebaskan imajinasi Anda dengan ASUS Gaming K16​ yang tangguh! Baik untuk bekerja kreatif atau bersenang-senang bermain game, prosesor Intel® Core™ seri H Generasi ke-12 dan 13​ dan GPU Laptop Hingga NVIDIA® GeForce RTX™ 3050​ memberi Anda semua kekuatan multitasking yang Anda perlukan, dengan MUX Switch1 yang memberi Anda kendali penuh atas pekerjaan kinerja grafis. Manjakan mata Anda dengan layar WUXGA mengagumkan yang menghadirkan warna sangat cerah dan visual super halus, dan bersiaplah untuk menjelajahi dunia imajinasi Anda!",
        image:"/src/assets/imgs/Laptop/k16.png",
    },
    {
        id: 6,
        title: "ASUS Gaming V16",
        price: 12999000,
        category: "Laptop",
        description:"Siap untuk memulai imajinasi Anda? Temui ASUS Gaming V16 — akses penuh Anda ke dunia gaming dan kreativitas tanpa batas. Dilengkapi dengan desain futuristik dengan detail keren seperti lampu latar keyboard Turbo Blue yang membuatnya menonjol dari keramaian. Ditenagai oleh prosesor Intel® Core™ 7 dan GPU Laptop GeForce RTX™ 40 Series 1, ASUS Gaming V16 memberikan pengalaman gaming yang imersif dengan performa tak tertandingi serta grafis yang menakjubkan. Baik Anda menaklukkan dunia virtual atau mencoba ide kreatif baru Anda, ASUS Gaming V16 adalah gerbang Anda ke kemungkinan tanpa batas",
        image:"/src/assets/imgs/Laptop/v16.png"

    },
    {
        id:7,
        title:"ASUS Vivobook Go 14",
        price:5999000,
        category:"Laptop",
        description:"Ringan dan Ringkas, ini adalah ASUS Vivobook Go 14, dan dirancang untuk membuat Anda produktif dan tetap terhibur ke mana pun Anda pergi! Dengan engsel lay-flat 180°, pelindung webcam fisik, dan banyak fitur desain yang cermat, Vivobook Go 14 adalah laptop yang membebaskan Anda!",
        image:"/src/assets/imgs/Laptop/go14.png",
    },
    {
        id:8,
        title:"ASUS Vivobook S14",
        price:11499000,
        category:"Laptop",
        description:"Nikmati performa ASUS Vivobook S14 yang mempercepat produktifitas, teman ideal Anda untuk kehidupan sehari-hari. Baik untuk bekerja, belajar, laptop tipis dan stylish ini membantu Anda menyelesaikan tugas apa pun dengan mudah. Dilengkapi dengan prosesor hingga Intel® Core™ Ultra 7 (Seri 2) dan baterai 70 WHrs yang memberikan daya tahan baterai hingga 20 jam1, laptop ini memastikan daya yang andal untuk produktivitas yang lancar. Desain metaliknya modern dan praktis, sementara layar 2K IPS-level2 yang cerah dan audio yang memukau menyempurnakan panggilan video dan streaming. Dibuat untuk pengalaman yang lancar, ASUS Vivobook S14 memberikan lebih banyak hal untuk Anda, memberi Anda waktu untuk menikmati momen-momen kehidupan sehari-hari",
        image:"/src/assets/imgs/Laptop/s14.png",
    },
    {
        id:9,
        title:"TUF Gaming VG279Q3R",
        price:900,
        category:"Monitor",
        description:"Monitor Gaming TUF Gaming VG279Q3R berukuran 27-inci, Full HD (1920x1080), 180Hz, Fast IPS, Extreme Low Motion Blur™, 1ms (GTG), FreeSync ™, Variable Overdrive, 100% sRGB",
        image:"/src/assets/imgs/Monitor/vg27.png",
    },
    {
        id:10,
        title:"TUF Gaming VG27VQ3B",
        price:900,
        category:"Monitor",
        description:"TUF Gaming VG27VQ3B Gaming Monitor – 27 inch Full HD, Curved, 180Hz, ELMB SYNC, FreeSync, 1ms response time, 90% DCI-P3, DisplayWidget Center",
        image:"/src/assets/imgs/Monitor/vg27vq.png",
    },
    {
        id:11,
        title:"ProArt Display 6K PA32QCV",
        price:900,
        category:"Monitor",
        description:"Monitor Profesional ASUS ProArt Display 6K PA32QCV – 32-inci (31.5-inch viewable), IPS, 6K (6016 x 3384), 98% DCI-P3, LuxPixel™ AGLR, Light Sync, Akurasi Warna ΔE <2, Calman Verified, Thunderbolt 4 PD 96W, VESA DisplayHDR 600 dan VESA MediaSync, Auto KVM, Stand Ergonomis, ASUS DisplayWidget Center, Ramah Lingkungan",
        image:"/src/assets/imgs/Monitor/proart6k.png",
    },
    {
        id:12,
        title:"ProArt Display PA27JCV",
        price:900,
        category:"Monitor",
        description:"Monitor Profesional ASUS ProArt Display 5K PA27JCV - 27-inci, IPS, 5K (5120 x 2880), 99% DCI-P3, LuxPixel™ AGLR, Light Sync, Akurasi Warna ΔE <2, Calman Verified, USB-C PD 96W, VESA DisplayHDR 500 dan VESA MediaSync, Auto KVM, Stand Ergonomis, Ramah Lingkungan",
        image:"/src/assets/imgs/Monitor/proartpa27.png",
    },
        {
        id:13,
        title:"ASUS RT-BE92U",
        price:900,
        category:"Wifi",
        description:"Tingkatkan rumah pintar Anda dengan WiFi 7 tri-band berkecepatan tinggi hingga 9700 Mbps, peningkatan jangkauan dengan ASUS RF dan teknologi Smart AiMesh berbasis AI, serta kapasitas jaringan kabel hingga 20G. ASUS RT-BE92U menghadirkan WiFi 6 GHz yang superior dan jaringan 10G yang future-proof. Dengan rangkaian ASUS Network Security terbaru dan fitur canggih seperti IoT Network, RT-BE92U melindungi jaringan Anda secara menyeluruh, 24/7.",
        image:"/src/assets/imgs/Wifi/asusbe92.png",
    },
    {
        id:14,
        title:"TUF Gaming VG27VQ3B",
        price:900,
        category:"Wifi",
        description:"GT-BE98 Router Gaming Quad-band WiFi 7 (802.11be), dukungan bandwidth 320MHz baru dan 4096-QAM, dua port 10G, WAN cadangan, Triple-level Game Acceleration, Mode Mobile Game, AURA RGB, dukungan AiMesh, keamanan jaringan bebas biaya langganan, dan fitur VPN komprehensif.",
        image:"/src/assets/imgs/Wifi/rograpture.png",
    },
    {
        id:15,
        title:"RTBE50",
        price:900,
        category:"Wifi",
        description:"Elevate your smart home with blazing-fast dual-band Wi-Fi 7 speeds of up to 3600 Mbps and boosted coverage with AI-boosted Smart AiMesh technology. With next-gen ASUS advanced network technologies such as IoT Network, the RT-BE50 safeguard your network end-to-end, 24/7.",
        image:"/src/assets/imgs/Wifi/rtbe50.png",
    },
    {
        id:16,
        title:"ProArt Display PA27JCV",
        price:900,
        category:"Wifi",
        description:"Terinspirasi dari desain unik dan sayap drone yang tangguh, TUF Gaming BE3600 memadukan tampilan elegan dengan efisiensi pendinginan canggih. Desain berongga di kedua sisinya meningkatkan pembuangan panas untuk memberikan operasi stabil sepanjang hari agar pengalaman internet dan gaming Anda meningkat.",
        image:"/src/assets/imgs/Wifi/tufbe.jpg",
    },

];

export default products;