document.addEventListener('DOMContentLoaded', () => {
    // --- DATA ---
    // This is mock data. In a real app, this would come from a database.

    // Unified User/Profile Data
const allUsers = {
    'user_guest': { id: 'user_guest', name: 'Guest', avatar: 'https://placehold.co/100x100/A0AEC0/FFFFFF?text=G', bio: 'This is your profile. Add cars and products to make it your own!' },
    'user_ahmed': { id: 'user_ahmed', name: 'Ahmed', avatar: 'https://randomuser.me/api/portraits/men/38.jpg', bio: 'JDM enthusiast and classic car restorer.' },
    'user_youssef': { id: 'user_youssef', name: 'Youssef', avatar: 'https://randomuser.me/api/portraits/men/32.jpg', bio: 'Pushing the limits of performance with widebody builds.' },
    'user_layla': { id: 'user_layla', name: 'Layla', avatar: 'https://randomuser.me/api/portraits/women/44.jpg', bio: 'Lover of modern supercars and vibrant colors.' },
    'user_khaled': { id: 'user_khaled', name: 'Khaled', avatar: 'https://randomuser.me/api/portraits/men/33.jpg', bio: 'Bringing back the golden era of rotary engines.' },
    'user_fatima': { id: 'user_fatima', name: 'Fatima', avatar: 'https://randomuser.me/api/portraits/women/47.jpg', bio: 'Chasing top speed with American muscle and hypercars.' },
    'user_omar': { id: 'user_omar', name: 'Omar', avatar: 'https://randomuser.me/api/portraits/men/35.jpg', bio: 'Collector of legendary analog supercars.' },
    'user_nadia': { id: 'user_nadia', name: 'Nadia', avatar: 'https://randomuser.me/api/portraits/women/50.jpg', bio: 'Appreciating automotive art and track-focused machines.' },
    'user_hana': { id: 'user_hana', name: 'Hana', avatar: 'https://randomuser.me/api/portraits/women/52.jpg', bio: 'Curator of rare homologation specials from the 90s.' },
    'user_sami': { id: 'user_sami', name: 'Sami', avatar: 'https://randomuser.me/api/portraits/men/41.jpg', bio: 'Modern classics and future icons.' },
    'user_zara': { id: 'user_zara', name: 'Zara', avatar: 'https://randomuser.me/api/portraits/women/55.jpg', bio: 'Pure driving pleasure and analog experiences.' },
    'user_karim': { id: 'user_karim', name: 'Karim', avatar: 'https://randomuser.me/api/portraits/men/43.jpg', bio: 'Drift culture and Japanese racing legends.' },
    'user_amir': { id: 'user_amir', name: 'Amir', avatar: 'https://randomuser.me/api/portraits/men/45.jpg', bio: 'British engineering and grand touring.' },
    'user_dina': { id: 'user_dina', name: 'Dina', avatar: 'https://randomuser.me/api/portraits/women/58.jpg', bio: 'Lightweight sports cars and track day performance.' }
};
    // Data for the main store/products (RESTORED ORIGINAL + NEW)
    let allProducts = [
        { id: 'c1', name: 'Classic Red Porsche 911', price: 125000, description: 'A stunning, fully restored classic Porsche 911 in Guards Red. A true icon of automotive history.', images: ['https://th.bing.com/th/id/R.c8aa41918d2bee15f8ccdba522e7745e?rik=oYhtsPDfdrwYRA&pid=ImgRaw&r=0', 'https://th.bing.com/th/id/OIP.3C40o7F1_BsYcp3bmRoPtwHaE8?r=0&w=600&h=400&rs=1&pid=ImgDetMain', 'https://th.bing.com/th/id/OIP.wdLaFe0kpbZOEY5H__S_swHaEK?r=0&rs=1&pid=ImgDetMain'], category: 'cars', car_type: 'gasoline', car_mileage: 50000, location: 'Cairo, Egypt', ownerId: 'user_ahmed', contact: '+201001234567', car_model: '911 Carrera', car_year: 1973, car_condition: 'used' },
        { id: 'c2', name: 'Lamborghini Aventador SVJ', price: 550000, description: 'Experience the raw power and breathtaking design of the Aventador SVJ. A hypercar that commands attention.', images: ['https://th.bing.com/th/id/R.7e4f176dacc7aeaeeb0b21a4be11ab04?rik=gOnHjxLFCuL%2fvA&pid=ImgRaw&r=0'], category: 'cars', car_type: 'gasoline', car_mileage: 10000, location: 'Dubai, UAE', ownerId: 'user_layla', contact: '+971501234567', car_model: 'Aventador SVJ', car_year: 2021, car_condition: 'used' },
        { id: 'c3', name: 'Nissan GT-R Nismo', price: 220000, description: 'The ultimate track weapon for the street. The GT-R Nismo offers unparalleled performance and handling.', images: ['https://th.bing.com/th/id/OIP.Eu1hztcTURmhbgr2htzv_AHaEL?r=0&w=1912&h=1080&rs=1&pid=ImgDetMain', 'https://images5.alphacoders.com/115/thumbbig-1156061.webp'], category: 'cars', car_type: 'gasoline', car_mileage: 20000, location: 'Riyadh, Saudi Arabia', ownerId: 'user_youssef', contact: '+966551234567', car_model: 'GT-R Nismo', car_year: 2022, car_condition: 'used' },
        { id: 'c4', name: 'Custom Widebody Challenger', price: 95000, description: 'A one-of-a-kind Dodge Challenger featuring a custom widebody kit and aggressive styling.', images: ['https://th.bing.com/th/id/OIP.24ACyZ11s4qEZR7TSJEUhAHaFj?r=0&w=790&h=593&rs=1&pid=ImgDetMain'], category: 'cars', car_type: 'gasoline', car_mileage: 30000, location: 'Amman, Jordan', ownerId: 'user_fatima', contact: '+962791234567', car_model: 'Challenger Hellcat', car_year: 2018, car_condition: 'used' },
        { id: 'p10', name: 'Porsche Carbon Fiber LED Steering Wheel', price: 799.99, description: 'Custom wheel with LED shift indicators and ergonomic leather grips.', images: ['https://www.flaminghawk.com/cdn/shop/files/porsche-custom-carbon-fiber-steering-wheel_1220x_crop_center.jpg?v=1703352725', 'https://lz-customs.com/cdn/shop/products/6_170dfa7f-973b-47e9-b47b-21cfd7a80506.jpg?v=1665399772'], category: 'tuned', location: 'Cairo, Egypt', ownerId: 'user_ahmed', contact: '+201002345678' },
        { id: 'p11', name: 'AzoraMotors Carbon Sport Wheel', price: 649.50, description: 'Hand-made carbon fiber wheel with a sporty red stripe and contrast stitching.', images: ['https://azoramotorsport.com/cdn/shop/files/E1A9901E-D70D-4429-9A7C-67E2917F7A5F.jpg?v=1719841794&width=1170'], category: 'tuned', location: 'Dubai, UAE', ownerId: 'user_layla', contact: '+971502345678' },
        { id: 'p12', name: 'Leather Sport Steering Wheel', price: 329.00, description: 'Enhance your grip and style with this leather wheel with a sporty red accent.', images: ['https://i.ebayimg.com/images/g/KT0AAOSw74Rdz0v7/s-l400.jpg'], category: 'tuned', location: 'Riyadh, Saudi Arabia', ownerId: 'user_youssef', contact: '+966552345678' },
        { id: 'p13', name: 'Corvette C8 Carbon/White Wheel', price: 899.00, description: 'A bold statement for your C8. Genuine carbon fiber and pristine white leather.', images: ['https://www.flaminghawk.com/cdn/shop/files/corvette-c8-carbon-fiber-steering-wheel.jpg?v=1702998244&width=345'], category: 'tuned', location: 'Amman, Jordan', ownerId: 'user_fatima', contact: '+962792345678' },
        { id: 'p14', name: 'Carbon Revolution CR-9 Wheel', price: 3499.00, description: 'Ultra-lightweight, single-piece carbon fiber wheel for maximum performance.', images: ['https://cdn.luxatic.com/wp-content/uploads/2012/06/Carbon-Fiber-Wheel-by-Carbon-Revolution-1.jpg', 'https://mikeshouts.com/wp-content/uploads/2012/06/Carbon-Revolution-CR-9-Series-4.jpg', 'https://www.carbonrev.com/wp-content/uploads/2022/10/news_futurecarbonfiber_1-768x430.jpg'], category: 'tuned', location: 'Cairo, Egypt', ownerId: 'user_ahmed', contact: '+201003456789' },
        { id: 'p15', name: 'Forgestar CF10 Gloss Black Wheel', price: 850.00, description: 'A deep concave 10-spoke design with a stunning gloss black carbon fiber finish.', images: ['https://ic.carid.com/forgestar-wheels/items/cf10-gloss-black_6.jpg'], category: 'tuned', location: 'Dubai, UAE', ownerId: 'user_layla', contact: '+971503456789' },
        { id: 'p16', name: '7-Spoke Carbon Weave Wheel', price: 920.00, description: 'Classic 7-spoke design with a modern carbon fiber weave pattern.', images: ['https://th.bing.com/th/id/OIP.Ns5ycFJNU3VDJU2THORe2gHaHa?r=0&rs=1&pid=ImgDetMain'], category: 'tuned', location: 'Riyadh, Saudi Arabia', ownerId: 'user_youssef', contact: '+966553456789' },
        { id: 'p17', name: 'Project 6GR Carbon Hydro Dip Wheel', price: 750.00, description: 'The Project 6GR-Seven wheel with a unique carbon fiber hydro-dipped finish.', images: ['https://project6gr.com/wp-content/uploads/2017/06/project-6gr-seven-carbon-fiber-hydro-dip-.jpg'], category: 'tuned', location: 'Amman, Jordan', ownerId: 'user_fatima', contact: '+962793456789' },
        { id: 'a1', name: 'Car Phone Holder', price: 25.00, description: 'A sturdy and reliable phone holder for your dashboard.', images: ['https://i5.walmartimages.com/asr/7c22934c-4a29-43a4-8b8a-42c2a3746129.06a09040e2c3c623916834d8251910d5.jpeg'], category: 'accessories', ownerId: 'user_ahmed', contact: '+201001112222' },
        { id: 'a2', name: 'LED Interior Light Strips', price: 45.00, description: 'Customizable RGB LED strips to light up your car\'s interior.', images: ['https://i.ebayimg.com/images/g/M-oAAOSw5cNYg~qU/s-l1600.jpg'], category: 'accessories', ownerId: 'user_youssef', contact: '+966551112222' },
    ];
    
    let showcaseCars = [
    { id: 'rmc1', type: 'tuner', ownerId: 'user_youssef', images: ['https://i.pinimg.com/736x/f3/17/dd/f317ddf5eb44b07b52cc7a043226685b.jpg', 'https://www.tuningblog.eu/wp-content/uploads/2020/02/Liberty-Walk-Nissan-GT-R-R35-ADVAN-Tuning-2.jpg'], name: 'Liberty Walk GTR R35', description: 'A fully built Nissan GTR R35 featuring a Liberty Walk widebody kit, custom aero, and a tuned engine pushing over 1200hp.', details: 'Model: Nissan GT-R R35, Year: 2018, Mods: Liberty Walk Kit, Armytrix Exhaust, Upgraded Turbos.', likes: 1520, isForAuction: true, auctionId: 'auc1' },
    { id: 'rmc2', type: 'supercar', ownerId: 'user_layla', images: ['https://i.pinimg.com/736x/2a/78/a5/2a78a5b17ed6f98aa26839b0c49b619e.jpg'], name: 'Purple McLaren 720S', description: 'A stunning McLaren 720S in a custom purple wrap. Features lightweight wheels and a performance exhaust system.', details: 'Model: McLaren 720S, Year: 2020, Mods: Custom Wrap, Fi Exhaust, Vossen Wheels.', likes: 2300, isForAuction: false, auctionId: null },
    { id: 'rmc3', type: 'tuner', ownerId: 'user_khaled', images: ['https://dsportmag.com/wp-content/uploads/2017/11/Online-NewsAndUpdates-SEMASwaps-010-FCFront.jpg'], name: 'Widebody Mazda RX-7 FC', description: 'A classic JDM icon. This FC RX-7 has been meticulously restored and fitted with a Pandem widebody kit.', details: 'Model: Mazda RX-7 (FC), Year: 1990, Mods: Pandem Widebody, 13B Rotary Engine Rebuild, GReddy Turbo Kit.', likes: 890, isForAuction: false, auctionId: null },
    { id: 'rmc4', type: 'supercar', ownerId: 'user_fatima', images: ['https://static1.hotcarsimages.com/wordpress/wp-content/uploads/2023/03/hennessey-venom-f5-05-sunny-high-1-1.jpg'], name: 'Hennessey Venom F5', description: 'One of the fastest cars on the planet, the Venom F5 is a masterpiece of American engineering. This example is finished in a striking yellow.', details: 'Model: Hennessey Venom F5, Year: 2023, Engine: 6.6L Twin-Turbo V8 "Fury".', likes: 3100, isForAuction: true, auctionId: 'auc2' },
    { id: 'rmc5', type: 'supercar', ownerId: 'user_omar', images: ['https://www.supercars.net/blog/wp-content/uploads/2021/04/pictures_ferrari_f50_1995_8.jpg'], name: 'Classic Ferrari F50', description: 'A legendary supercar with a naturally aspirated V12 engine derived from Formula 1. A true collector\'s item.', details: 'Model: Ferrari F50, Year: 1995, Engine: 4.7L V12.', likes: 4500, isForAuction: true, auctionId: 'auc3' },
    { id: 'rmc6', type: 'supercar', ownerId: 'user_nadia', images: ['https://www.topgear.com/sites/default/files/news-listicle/image/2015/11/row_0804.jpg?w=1280&h=720'], name: 'Pagani Zonda Revolucion', description: 'The ultimate track-focused version of the Zonda. An incredible combination of art and performance.', details: 'Model: Pagani Zonda Revolucion, Year: 2013, Engine: 6.0L V12.', likes: 5200, isForAuction: false, auctionId: null },
    { id: 'rmc7', type: 'tuner', ownerId: 'user_ahmed', images: ['https://i.ytimg.com/vi/LOAeWVUprNk/maxresdefault.jpg'], name: '900hp Lexus SC400', description: 'A true sleeper build. This Lexus SC400 has a fully built 2JZ engine swap, pushing over 900 horsepower.', details: 'Model: Lexus SC400, Year: 1998, Mods: 2JZ-GTE Swap, Precision Turbo, AEM Infinity ECU.', likes: 3800, isForAuction: false, auctionId: null },
    { id: 'rmc8', type: 'supercar', ownerId: 'user_hana', images: ['https://static0.topspeedimages.com/wordpress/wp-content/uploads/jpg/201508/1998-mercedes-clk-gtr-9.jpg'], name: 'Mercedes-Benz CLK GTR', description: 'A rare homologation special, essentially a Le Mans race car for the road. One of the most sought-after cars of the 90s.', details: 'Model: Mercedes-Benz CLK GTR, Year: 1998, Engine: 6.9L V12.', likes: 6100, isForAuction: true, auctionId: 'auc4' },
    { id: 'rmc9', type: 'tuner', ownerId: 'user_sami', images: ['https://i.ytimg.com/vi/2RdWXW7yiSQ/maxresdefault.jpg'], name: 'Honda Civic EK9', description: 'A clean Honda Civic EK9 build with tasteful JDM mods.', details: 'Model: Honda Civic EK9, Year: 1999, Mods: Spoon Engine, Mugen Exhaust, Volk TE37 Wheels.', likes: 1300, isForAuction: true, auctionId: 'auc5' },
    { id: 'rmc10', type: 'tuner', ownerId: 'user_zara', images: ['https://cdna.artstation.com/p/assets/images/images/002/629/202/large/mikhail-sharov-s2k-post-2.jpg?1463843775'], name: 'Honda S2000 AP2', description: 'A beautifully shot S2000 AP2 with carbon fiber accents.', details: 'Model: Honda S2000 AP2, Year: 2007, Mods: Carbon Hood, Titanium Exhaust, Volk CE28N Wheels.', likes: 2100, isForAuction: true, auctionId: 'auc6' },
    { id: 'rmc11', type: 'tuner', ownerId: 'user_khaled', images: ['https://i.ytimg.com/vi/x2DvroFAQ4I/maxresdefault.jpg'], name: 'Mazda RX-7 FD', description: 'An RX-7 FD in immaculate condition with period-correct mods.', details: 'Model: Mazda RX-7 FD, Year: 1995, Mods: RE Amemiya Kit, HKS Turbo, Enkei RPF1 Wheels.', likes: 1750, isForAuction: true, auctionId: 'auc7' },
    { id: 'rmc12', type: 'supercar', ownerId: 'user_fatima', images: ['https://i.pinimg.com/originals/78/87/ae/7887ae811486c186caedf90b1eb99033.jpg'], name: 'Lamborghini Aventador SV', description: 'A striking Aventador SV finished in custom red.', details: 'Model: Lamborghini Aventador SV, Year: 2016, Engine: 6.5L V12.', likes: 2950, isForAuction: true, auctionId: 'auc8' },
    { id: 'rmc13', type: 'tuner', ownerId: 'user_karim', images: ['https://tse1.mm.bing.net/th/id/OIP.YS0eJ2uVHqfzH_7kFuhCQgAAAA?rs=1&pid=ImgDetMain&o=7&rm=3'], name: 'Nissan Silvia S15', description: 'Iconic drift machine in pristine condition.', details: 'Model: Nissan Silvia S15, Year: 2001, Mods: SR20DET, HKS Turbo, Bride Seats.', likes: 1600, isForAuction: false, auctionId: null },
    { id: 'rmc14', type: 'supercar', ownerId: 'user_amir', images: ['https://exclusivecarregistry.com/images/cars/preview/thumb_94360.jpg'], name: 'Aston Martin DB11', description: 'A luxurious grand tourer with British elegance.', details: 'Model: Aston Martin DB11, Year: 2019, Engine: 5.2L Twin-Turbo V12.', likes: 2400, isForAuction: false, auctionId: null },
    { id: 'rmc15', type: 'supercar', ownerId: 'user_dina', images: ['https://www.thelotusforums.com/wp-content/uploads/2014/08/CW_MotorExpo-2.jpg'], name: 'Lotus Exige Cup 430', description: 'Track-focused British sports car with lightweight construction.', details: 'Model: Lotus Exige Cup 430, Year: 2018, Engine: 3.5L Supercharged V6.', likes: 1850, isForAuction: false, auctionId: null },
    { id: 'rmc16', type: 'supercar', ownerId: 'user_hana', images: ['https://th.bing.com/th/id/R.08d5d4dd2590003a3896e495184a3c8f?rik=aT3Hy%2fGeJnwhOg&riu=http%3a%2f%2f4.bp.blogspot.com%2f-QAwRbk-Jifk%2fT4W_6Z6RD_I%2fAAAAAAAAAd0%2fEOhi8WUKDpE%2fs1600%2f800px-Sesto4.JPG&ehk=tl8t98pR%2fLbZiq7VuBxJgj5zUH3gDhuL3VezGxzaDgA%3d&risl=&pid=ImgRaw&r=0'], name: 'Lamborghini Sesto Elemento', description: 'Extremely rare and lightweight Lamborghini built for the track.', details: 'Model: Lamborghini Sesto Elemento, Year: 2011, Engine: 5.2L V10.', likes: 4000, isForAuction: true, auctionId: 'auc9' },
    { id: 'rmc17', type: 'tuner', ownerId: 'user_youssef', images: ['https://i.pinimg.com/736x/f3/17/dd/f317ddf5eb44b07b52cc7a043226685b.jpg'], name: 'Toyota Supra MK4', description: 'Legendary Supra with a single turbo upgrade.', details: 'Model: Toyota Supra MK4, Year: 1998, Mods: 2JZ-GTE Single Turbo, HKS Exhaust.', likes: 3500, isForAuction: false, auctionId: null },
    { id: 'rmc18', type: 'tuner', ownerId: 'user_layla', images: ['https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/37fa464a-3cb5-470a-8f84-d996ef513602/d1znhdw-47f7e4b5-9157-4984-98eb-5348d9ce91ab.jpg/v1/fill/w_1024,h_768,q_75,strp/gtr34r_by_roof01_d1znhdw-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzY4IiwicGF0aCI6IlwvZlwvMzdmYTQ2NGEtM2NiNS00NzBhLThmODQtZDk5NmVmNTEzNjAyXC9kMXpuaGR3LTQ3ZjdlNGI1LTkxNTctNDk4NC05OGViLTUzNDhkOWNlOTFhYi5qcGciLCJ3aWR0aCI6Ijw9MTAyNCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.irVTgfVGByylYrZ0mOkekvjjhXruPFOcEM7gkjxuWnE'], name: 'Nissan Skyline GT-R R34', description: 'One of the most iconic JDM cars in history.', details: 'Model: Nissan GT-R R34, Year: 1999, Mods: RB26DETT, Nismo Aero Kit.', likes: 4800, isForAuction: false, auctionId: null },
    { id: 'rmc19', type: 'supercar', ownerId: 'user_khaled', images: ['https://live.staticflickr.com/65535/50022299698_867dbd632b_z.jpg'], name: 'Ferrari 488 Pista', description: 'Track-focused version of the Ferrari 488 with aggressive aero.', details: 'Model: Ferrari 488 Pista, Year: 2019, Engine: 3.9L Twin-Turbo V8.', likes: 3900, isForAuction: false, auctionId: null },
    { id: 'rmc20', type: 'supercar', ownerId: 'user_fatima', images: ['https://th.bing.com/th/id/R.1c880f8d6cbabeb5bd1313d64aa7c198?rik=kk9ptF25Xtsa2g&riu=http%3a%2f%2fcdn.motorpage.ru%2fPhotos%2f800%2f11EAA.jpg&ehk=vorKUmw3ikhcMBQ8Q5ruWvAjMlwY5XZrEFQHuXjwdXg%3d&risl=&pid=ImgRaw&r=0'], name: 'Bugatti Chiron', description: 'A hypercar masterpiece with unmatched performance.', details: 'Model: Bugatti Chiron, Year: 2021, Engine: 8.0L Quad-Turbo W16.', likes: 7200, isForAuction: true, auctionId: 'auc10' }
];
// Data for active auctions
let auctionData = {
    'auc1': { carId: 'rmc1', endTime: new Date().getTime() + 2 * 24 * 60 * 60 * 1000, startBid: 150000, bids: [{ user: 'UserA', amount: 152000 }, { user: 'UserB', amount: 155000 }], currentBid: 155000 },
    'auc2': { carId: 'rmc4', endTime: new Date().getTime() + 1 * 24 * 60 * 60 * 1000, startBid: 2800000, bids: [{ user: 'UserC', amount: 2850000 }], currentBid: 2850000 },
    'auc3': { carId: 'rmc5', endTime: new Date().getTime() + 4 * 24 * 60 * 60 * 1000, startBid: 1500000, bids: [{ user: 'UserD', amount: 1550000 }], currentBid: 1550000 },
    'auc4': { carId: 'rmc8', endTime: new Date().getTime() + 3 * 24 * 60 * 60 * 1000, startBid: 2000000, bids: [], currentBid: 2000000 },
    'auc5': { carId: 'rmc9', endTime: new Date().getTime() + 5 * 24 * 60 * 60 * 1000, startBid: 350000, bids: [{ user: 'UserE', amount: 360000 }], currentBid: 360000 },
    'auc6': { carId: 'rmc10', endTime: new Date().getTime() + 2 * 24 * 60 * 60 * 1000, startBid: 1250000, bids: [], currentBid: 1250000 },
    'auc7': { carId: 'rmc11', endTime: new Date().getTime() + 6 * 24 * 60 * 60 * 1000, startBid: 1800000, bids: [{ user: 'UserF', amount: 1820000 }, { user: 'UserG', amount: 1850000 }], currentBid: 1850000 },
    'auc8': { carId: 'rmc12', endTime: new Date().getTime() + 3 * 24 * 60 * 60 * 1000, startBid: 950000, bids: [], currentBid: 950000 },
    'auc9': { carId: 'rmc16', endTime: new Date().getTime() + 7 * 24 * 60 * 60 * 1000, startBid: 2500000, bids: [], currentBid: 2500000 },
    'auc10': { carId: 'rmc20', endTime: new Date().getTime() + 10 * 24 * 60 * 60 * 1000, startBid: 3000000, bids: [{ user: 'UserH', amount: 3100000 }], currentBid: 3100000 }
};

    // Data for donation gifts
    const donationGifts = [
        { id: 'gift1', name: 'Spark Plug', image: 'https://cdn-icons-png.flaticon.com/512/81/81446.png', price: 10 },
        { id: 'gift2', name: 'Tire', image: 'https://cdn-icons-png.flaticon.com/512/1048/1048245.png', price: 50 },
        { id: 'gift3', name: 'NOS Bottle', image: 'https://cdn-icons-png.flaticon.com/512/2933/2933777.png', price: 100 },
        { id: 'gift4', name: 'Turbo', image: 'https://cdn-icons-png.flaticon.com/512/1179/1179498.png', price: 500 }
    ];
    
    // User's wallet balance
    let userWalletBalance = 2500; // Starting balance for demo

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let likedItems = JSON.parse(localStorage.getItem('likedItems')) || [];
    let userProducts = JSON.parse(localStorage.getItem('userProducts')) || [];
    let userShowcaseCars = JSON.parse(localStorage.getItem('userShowcaseCars')) || [];
    
    // Combine initial data with user-added data
    allProducts.push(...userProducts.filter(up => !allProducts.some(p => p.id === up.id)));
    showcaseCars.push(...userShowcaseCars.filter(usc => !showcaseCars.some(sc => sc.id === usc.id)));


  const categories = {
    'cars': { 
        name: 'Cars For Sale', 
        image: 'https://th.bing.com/th/id/R.a2f9b85c262d5ac71c0b1959fa4cfd21?rik=AY%2fhQk0%2bNox1FA&riu=http%3a%2f%2fwww.carlogos.org%2flogo%2fCorvette-symbol-640x480.jpg&ehk=MQJkxDigrW9GU3%2b%2bSrJEiFp8x5%2bPMA0jRl0kjcBiv2g%3d&risl=&pid=ImgRaw&r=0' 
    },
    'tuned': { 
        name: 'Tuned', 
        image: 'https://th.bing.com/th/id/OIP.2MfC8JGJ-1I6zu1XKqncCAHaFy?r=0&w=2560&h=2003&rs=1&pid=ImgDetMain' 
    },
    'accessories': { 
        name: 'Accessories', 
        image: 'https://www.jcwhitney.com/wp-content/uploads/2024/07/The-Best-Car-Accessories-for-Personalization-3.webp' 
    }
};

// --- DOM Elements ---
const mainContainer = document.getElementById('app-main');
const mobileNav = document.getElementById('mobile-nav');
const cartOverlay = document.getElementById('cart-overlay');
const imageViewerModal = document.getElementById('image-viewer-modal');
const donationModal = document.getElementById('donation-modal');
const htmlElement = document.documentElement;
const globalMessageBox = document.getElementById('global-message-box');
const confirmationModal = document.getElementById('confirmation-modal');
const confirmOkBtn = document.getElementById('confirm-ok-btn');
const confirmCancelBtn = document.getElementById('confirm-cancel-btn');
const confirmMessage = document.getElementById('confirmation-modal-message');

let activeAuctionTimer = null;
let currentImageViewerData = { images: [], currentIndex: 0, elementId: null };
let lastVisitedPage = { key: 'home', params: [] };


    // --- Helper Functions ---

    function showConfirmation(message) {
        return new Promise((resolve) => {
            confirmMessage.textContent = message;
            confirmationModal.classList.remove('hidden');
            confirmationModal.classList.add('active'); 

            const handleConfirm = () => {
                confirmationModal.classList.remove('active');
                confirmationModal.classList.add('hidden');
                confirmOkBtn.removeEventListener('click', handleConfirm);
                confirmCancelBtn.removeEventListener('click', handleCancel);
                resolve(true);
            };

            const handleCancel = () => {
                confirmationModal.classList.remove('active');
                confirmationModal.classList.add('hidden');
                confirmOkBtn.removeEventListener('click', handleConfirm);
                confirmCancelBtn.removeEventListener('click', handleCancel);
                resolve(false);
            };

            confirmOkBtn.addEventListener('click', handleConfirm);
            confirmCancelBtn.addEventListener('click', handleCancel);
        });
    }

    function renderProducts(products, container, isUserProducts = false) {
        if (!container) return;
        container.innerHTML = '';
        if (!products || products.length === 0) {
            container.innerHTML = `<p class="text-gray-500 dark:text-gray-400 text-center col-span-full">${isUserProducts ? 'You have no products listed.' : 'No products to display.'}</p>`;
            return;
        }
        products.forEach(p => {
            const isLiked = likedItems.includes(p.id);
            const likeButtonClass = isLiked ? 'text-red-500 fas' : 'text-gray-600 dark:text-gray-300 far';
            const owner = allUsers[p.ownerId] || { name: 'Unknown Seller' };

            const card = document.createElement('div');
            card.className = 'product-card bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden flex flex-col group profile-card';
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');

            let deleteButtonHtml = isUserProducts ? `
                <button data-item-id="${p.id}" data-item-type="product" class="delete-item-btn absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white w-8 h-8 rounded-full text-xs z-10 flex items-center justify-center" aria-label="Delete ${p.name}">
                    <i class="fas fa-times"></i>
                </button>
            ` : '';

            card.innerHTML = `
                <div class="product-image-container relative">
                    <img src="${p.images[0] || 'https://placehold.co/600x400/CCCCCC/000000?text=No+Image'}" alt="${p.name}" class="product-image image-modal-trigger" data-element-id="${p.id}" data-element-type="product">
                    ${deleteButtonHtml}
                    <button data-item-id="${p.id}" class="like-button absolute top-2 left-2 bg-white dark:bg-gray-700 w-8 h-8 rounded-full text-xs shadow-md z-10 flex items-center justify-center" aria-label="Like">
                        <i class="${likeButtonClass} fa-heart"></i>
                    </button>
                </div>
                <div class="p-4 flex flex-col flex-grow">
                    <h3 class="font-semibold text-lg mb-2">${p.name}</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mb-2">by <a href="#" data-page-link="user-profile" data-user-id="${p.ownerId}" class="hover:underline text-amber-500">${owner.name}</a></p>
                    <div class="flex justify-between items-center mt-auto pt-2">
                        <span class="font-bold text-xl text-gray-800 dark:text-white">$${p.price.toLocaleString()}</span>
                        <button data-product-id="${p.id}" class="add-to-cart-btn btn-secondary font-bold py-1.5 px-3 rounded-lg text-xs">Add to Cart</button>
                    </div>
                </div>
            `;
            container.appendChild(card);
        });
    }
    
    function renderShowcaseCars(cars, container, isUserCars = false) {
        if (!container) return;
        container.innerHTML = '';
        if (!cars || cars.length === 0) {
            container.innerHTML = `<p class="text-gray-500 dark:text-gray-400 text-center col-span-full">${isUserCars ? 'You have no cars in the showcase.' : 'No cars to display.'}</p>`;
            return;
        }
        
        cars.forEach(car => {
            const owner = allUsers[car.ownerId] || { name: 'Unknown', avatar: 'https://placehold.co/40x40' };
            const isLiked = likedItems.includes(car.id);
            const likeIconClass = isLiked ? 'fas text-red-500' : 'far';
            let auctionButtonHtml = '';
            if (car.isForAuction) {
                auctionButtonHtml = `<button data-auction-id="${car.auctionId}" class="view-auction-btn bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-transform duration-200 hover:scale-105">View Auction</button>`;
            }
            let deleteButtonHtml = isUserCars ? `
                <button data-item-id="${car.id}" data-item-type="showcase" class="delete-item-btn absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white w-8 h-8 rounded-full text-xs z-10 flex items-center justify-center" aria-label="Delete ${car.name}">
                    <i class="fas fa-times"></i>
                </button>
            ` : '';

            const cardHtml = `
                <div class="rate-my-car-card bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden flex flex-col group">
                    <div class="relative">
                        <img src="${car.images[0]}" alt="${car.name}" class="w-full h-64 object-cover card-image image-modal-trigger" data-element-id="${car.id}" data-element-type="showcase">
                        ${car.isForAuction ? '<div class="auction-badge absolute top-4 left-4 text-white font-bold px-3 py-1 rounded-full text-sm">AUCTION</div>' : ''}
                        ${deleteButtonHtml}
                    </div>
                    <div class="p-4 flex flex-col flex-grow">
                        <h3 class="font-bold text-xl mb-2">${car.name}</h3>
                        <div class="flex items-center mb-4">
                            <img src="${owner.avatar}" alt="${owner.name}" class="w-8 h-8 rounded-full mr-2">
                            <a href="#" data-page-link="user-profile" data-user-id="${car.ownerId}" class="text-gray-700 dark:text-gray-300 hover:underline">by ${owner.name}</a>
                        </div>
                        <div class="flex-grow"></div>
                        <div class="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <div class="flex items-center space-x-4">
                                <button data-item-id="${car.id}" class="like-button action-btn text-gray-500 dark:text-gray-400 hover:text-red-500 flex items-center space-x-1">
                                    <i class="${likeIconClass} fa-heart"></i>
                                    <span>${car.likes.toLocaleString()}</span>
                                </button>
                                <button data-car-id="${car.id}" class="donate-btn action-btn text-gray-500 dark:text-gray-400 hover:text-amber-500 flex items-center space-x-1">
                                    <i class="fas fa-gift"></i>
                                    <span>Donate</span>
                                </button>
                            </div>
                            ${auctionButtonHtml}
                        </div>
                    </div>
                </div>
            `;
            container.innerHTML += cardHtml;
        });
    }

    function updateCart() {
        const cartItemsContainer = document.getElementById('cart-items');
        const cartCountElement = document.getElementById('cart-count');
        const cartSubtotalElement = document.getElementById('cart-subtotal');

        if (!cartItemsContainer || !cartCountElement || !cartSubtotalElement) return;

        cartItemsContainer.innerHTML = cart.length === 0 ? '<p class="text-gray-500 dark:text-gray-400 text-center py-10">Your cart is empty.</p>' : '';
        
        if (cart.length > 0) {
            cart.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'cart-item mb-5';
                itemElement.innerHTML = `
                    <img src="${item.image || 'https://placehold.co/80x80/CCCCCC/000000?text=No+Image'}" alt="${item.name}" class="w-20 h-20 rounded-md object-cover mr-4 bg-gray-200 dark:bg-gray-700">
                    <div>
                        <p class="font-bold text-md">${item.name}</p>
                        <p class="text-sm text-gray-600 dark:text-gray-400">${item.quantity} × $${item.price.toFixed(2)}</p>
                    </div>
                    <div class="text-right">
                        <p class="font-semibold text-lg">$${(item.price * item.quantity).toFixed(2)}</p>
                        <button data-product-id="${item.id}" class="remove-from-cart-btn text-red-500 hover:text-red-700 text-sm" aria-label="Remove ${item.name} from cart">Remove</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemElement);
            });
        }

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.textContent = totalItems;
        cartCountElement.style.display = totalItems > 0 ? 'flex' : 'none';
        cartSubtotalElement.textContent = `$${cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}`;
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    function addToCart(productId) {
        const product = allProducts.find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ id: product.id, name: product.name, price: product.price, image: product.images[0], quantity: 1 });
        }
        updateCart();
    }

    function toggleLike(itemId) {
        const index = likedItems.indexOf(itemId);
        if (index > -1) {
            likedItems.splice(index, 1);
            showMessage('Post unliked.', 'info');
        } else {
            likedItems.push(itemId);
            showMessage('Post liked and saved!', 'success');
        }
        localStorage.setItem('likedItems', JSON.stringify(likedItems));
        
        const currentPageElement = mainContainer.querySelector('[data-page]');
        const currentPage = currentPageElement ? currentPageElement.dataset.page : null;
        
        if (currentPage === 'rate-my-car') {
            const currentTab = document.querySelector('.tab-button.active').dataset.tab;
            renderRateMyCarPageContent(currentTab);
        } else if (currentPage === 'likes') {
            renderLikedItemsPage();
        } else if (currentPage === 'user-profile') {
            // Re-render the part of the profile page that has the liked item
            const userId = document.getElementById('user-profile-header-name')?.dataset.userId;
            if (userId) showPage('user-profile', null, userId);
        }

        // Update like button state everywhere
        document.querySelectorAll(`.like-button[data-item-id="${itemId}"] i`).forEach(icon => {
            const isLiked = likedItems.includes(itemId);
            icon.classList.toggle('fas', isLiked);
            icon.classList.toggle('text-red-500', isLiked);
            icon.classList.toggle('far', !isLiked);
            icon.classList.toggle('text-gray-600', !isLiked);
            icon.classList.toggle('dark:text-gray-300', !isLiked);
        });
    }

    function openImageViewer(elementId, elementType) {
        let element;
        if (elementType === 'product') {
            element = allProducts.find(p => p.id === elementId);
        } else { // showcase
            element = showcaseCars.find(c => c.id === elementId);
        }

        if (!element || !element.images || element.images.length === 0) return;

        currentImageViewerData = {
            images: element.images,
            currentIndex: 0,
            elementId: elementId
        };
        updateImageViewer();
        imageViewerModal.classList.remove('hidden');
    }

    function updateImageViewer() {
        const { images, currentIndex } = currentImageViewerData;
        document.getElementById('image-viewer-main-image').src = images[currentIndex];
        document.getElementById('image-viewer-prev').style.display = images.length > 1 ? 'block' : 'none';
        document.getElementById('image-viewer-next').style.display = images.length > 1 ? 'block' : 'none';
    }

    function navigateImageViewer(direction) {
        const { images } = currentImageViewerData;
        currentImageViewerData.currentIndex = (currentImageViewerData.currentIndex + direction + images.length) % images.length;
        updateImageViewer();
    }
    
    function openDonationModal(carId) {
        const car = showcaseCars.find(c => c.id === carId);
        if (!car) return;

        document.getElementById('donation-modal-title').textContent = `Send a Gift for ${car.name}`;
        document.getElementById('donation-wallet-balance').textContent = `$${userWalletBalance.toFixed(2)}`;
        
        const giftsGrid = document.getElementById('donation-gifts-grid');
        giftsGrid.innerHTML = '';
        donationGifts.forEach(gift => {
            const giftEl = document.createElement('div');
            giftEl.className = 'gift-item p-4 bg-gray-100 dark:bg-gray-700 rounded-lg flex flex-col items-center justify-center';
            giftEl.dataset.giftId = gift.id;
            giftEl.dataset.carId = carId;
            giftEl.innerHTML = `
                <img src="${gift.image}" alt="${gift.name}" class="mb-2">
                <p class="font-semibold">${gift.name}</p>
                <p class="text-amber-500 font-bold">$${gift.price}</p>
            `;
            giftsGrid.appendChild(giftEl);
        });
        
        donationModal.classList.remove('hidden');
    }
    
    function processDonation(giftId, carId) {
        const gift = donationGifts.find(g => g.id === giftId);
        if (!gift) return;

        if (userWalletBalance < gift.price) {
            showMessage('Insufficient wallet balance.', 'error');
            return;
        }

        userWalletBalance -= gift.price;
        showMessage(`You sent a ${gift.name}! Thank you for your support.`, 'success');
        
        document.querySelectorAll('#donation-wallet-balance, #profile-wallet-balance').forEach(el => {
            if(el) el.textContent = `$${userWalletBalance.toFixed(2)}`;
        });
        
        donationModal.classList.add('hidden');
    }

    function renderRateMyCarPageContent(tab) {
        const contentContainer = document.getElementById('rate-my-car-content');
        if (!contentContainer) return;
        
        const dataToShow = (tab === 'auctions')
            ? showcaseCars.filter(car => car.isForAuction)
            : showcaseCars.filter(car => !car.isForAuction);

        const tuners = dataToShow.filter(c => c.type === 'tuner');
        const supercars = dataToShow.filter(c => c.type === 'supercar');

        const renderSection = (title, cars) => {
            if (cars.length === 0) return '';
            let sectionHtml = `<h3 class="text-3xl font-bold text-gray-800 dark:text-white col-span-full mb-6 mt-8">${title}</h3>`;
            const sectionContainer = document.createElement('div');
            sectionContainer.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8';
            renderShowcaseCars(cars, sectionContainer);
            return sectionHtml + sectionContainer.outerHTML;
        };
        
        contentContainer.innerHTML = '';
        if (tab === 'showcase') {
            contentContainer.innerHTML += renderSection('Tuners & Custom Builds', tuners);
            contentContainer.innerHTML += renderSection('Supercars & Exotics', supercars);
        } else { // Auctions tab
            contentContainer.innerHTML += renderSection('Live Auctions', dataToShow);
        }

        if (contentContainer.innerHTML.trim() === '') {
            contentContainer.innerHTML = `<p class="text-gray-500 dark:text-gray-400 text-center col-span-full py-10">No cars to display in this section.</p>`;
        }
    }
    
    function renderAuctionDetailsPage(auctionId) {
        if(activeAuctionTimer) clearInterval(activeAuctionTimer);

        const auction = auctionData[auctionId];
        if (!auction) { showPage('home'); return; }
        
        const car = showcaseCars.find(c => c.id === auction.carId);
        if (!car) { showPage('home'); return; }
        const owner = allUsers[car.ownerId] || { name: 'Unknown' };

        const imageEl = document.getElementById('auction-car-image');
        imageEl.src = car.images[0];
        imageEl.dataset.elementId = car.id;
        imageEl.dataset.elementType = 'showcase';

        document.getElementById('auction-car-name').textContent = car.name;
        document.getElementById('auction-car-owner').innerHTML = `Owned by <a href="#" data-page-link="user-profile" data-user-id="${car.ownerId}" class="hover:underline text-amber-500">${owner.name}</a>`;
        document.getElementById('auction-current-bid').textContent = `$${auction.currentBid.toLocaleString()}`;
        document.getElementById('auction-place-bid-btn').dataset.auctionId = auctionId;
        
        const bidHistoryContainer = document.getElementById('auction-bid-history');
        bidHistoryContainer.innerHTML = '';
        auction.bids.slice().reverse().forEach(bid => {
            const bidEl = document.createElement('div');
            bidEl.className = 'flex justify-between items-center text-sm p-1';
            bidEl.innerHTML = `
                <span class="font-semibold">${bid.user}</span>
                <span class="text-green-500 font-bold">$${bid.amount.toLocaleString()}</span>
            `;
            bidHistoryContainer.appendChild(bidEl);
        });
        
        const timerEl = document.getElementById('auction-timer');
        activeAuctionTimer = setInterval(() => {
            const now = new Date().getTime();
            const distance = auction.endTime - now;
            
            if (distance < 0) {
                clearInterval(activeAuctionTimer);
                timerEl.textContent = "AUCTION ENDED";
                document.getElementById('auction-bid-input').disabled = true;
                document.getElementById('auction-place-bid-btn').disabled = true;
                document.getElementById('auction-place-bid-btn').textContent = 'Ended';
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            timerEl.textContent = `${String(days).padStart(2, '0')}:${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }, 1000);
    }
    
    function placeBid(auctionId) {
        const auction = auctionData[auctionId];
        const bidInput = document.getElementById('auction-bid-input');
        const bidAmount = parseFloat(bidInput.value);

        if (!auction || isNaN(bidAmount)) {
            showMessage('Please enter a valid bid amount.', 'error');
            return;
        }

        if (bidAmount <= auction.currentBid) {
            showMessage('Your bid must be higher than the current bid.', 'error');
            return;
        }
        
        auction.currentBid = bidAmount;
        auction.bids.push({ user: 'You', amount: bidAmount });
        bidInput.value = '';
        showMessage('Bid placed successfully!', 'success');
        
        renderAuctionDetailsPage(auctionId);

        // Simulate another bid
        setTimeout(() => {
            if (Math.random() > 0.3) { // 70% chance of counter-bid
                const autoBidAmount = Math.floor(bidAmount / 1000) * 1000 + (Math.floor(Math.random() * 5) + 1) * 1000;
                if(autoBidAmount > auction.currentBid) {
                    auction.currentBid = autoBidAmount;
                    auction.bids.push({ user: `User${Math.floor(Math.random() * 100)}`, amount: autoBidAmount });
                    showMessage('Someone else placed a higher bid!', 'info');
                    renderAuctionDetailsPage(auctionId);
                }
            }
        }, 2500);
    }

    let currentCategory = null;

    function showPage(pageKey, param1 = null, param2 = null) {
        if(activeAuctionTimer) clearInterval(activeAuctionTimer);
        
        let pageId = pageKey;
        let categoryKey = null;
        let userId = null;
        let auctionId = null;
        let chatProductId = null;

        if (pageKey === 'category-products') categoryKey = param1;
        if (pageKey === 'user-profile') userId = param1;
        if (pageKey === 'auction-details') auctionId = param1;
        if (pageKey === 'chat') chatProductId = param1;

        const template = document.getElementById(`template-${pageId}`);
        if (!template) {
            console.error(`Template for page "${pageId}" not found.`);
            showPage('home');
            return;
        }

        if (pageId !== 'user-profile') {
            lastVisitedPage = { key: pageId, params: [param1, param2] };
        }

        mainContainer.innerHTML = template.innerHTML;
        window.scrollTo(0, 0);

        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.pageLink === pageId || (pageId.includes('category') && link.dataset.pageLink === 'products') || (pageId === 'likes' && link.dataset.pageLink === 'profile') || (pageId === 'rate-my-car' && link.dataset.pageLink === 'products')) {
                link.classList.add('active');
            }
        });

        if (pageId === 'products') {
            const categoriesGrid = document.getElementById('categories-grid');
            if (categoriesGrid) {
                categoriesGrid.innerHTML = '';
                for (const catKey in categories) {
                    const category = categories[catKey];
                    const catCard = document.createElement('a');
                    catCard.href = `#page-category-products-${catKey}`;
                    catCard.dataset.pageLink = 'category-products';
                    catCard.dataset.category = catKey;
                    catCard.className = 'category-card relative h-64 rounded-xl shadow-lg overflow-hidden flex items-end p-6 text-white cursor-pointer';
                    catCard.style.backgroundImage = `linear-gradient(to top, rgba(0,0,0,0.8), transparent), url('${category.image}')`;
                    catCard.innerHTML = `<h3 class="text-3xl font-bold z-10">${category.name}</h3>`;
                    categoriesGrid.appendChild(catCard);
                }
            }
        } else if (pageId === 'rate-my-car') {
            renderRateMyCarPageContent('showcase');
        } else if (pageId === 'category-products') {
            document.getElementById('product-list-title').textContent = categories[categoryKey].name;
            const productsToRender = allProducts.filter(p => p.category === categoryKey);
            renderProducts(productsToRender, document.getElementById('product-list-grid'));
        } else if (pageId === 'auction-details' && auctionId) {
            renderAuctionDetailsPage(auctionId);
        } else if (pageId === 'profile') {
            renderProducts(userProducts, document.getElementById('user-products-grid'), true);
            renderShowcaseCars(userShowcaseCars, document.getElementById('user-showcase-grid'), true);
            document.getElementById('profile-wallet-balance').textContent = `$${userWalletBalance.toFixed(2)}`;
        } else if (pageId === 'user-profile' && userId) {
            renderUserProfilePage(userId);
        } else if (pageId === 'likes') {
            renderLikedItemsPage();
        } else if (pageId === 'login') {
            setupLoginForm();
        } else if (pageId === 'add-product') {
            document.getElementById('product-category').addEventListener('change', (e) => {
                document.getElementById('car-details').classList.toggle('hidden', e.target.value !== 'cars');
            });
        } else if (pageId === 'add-showcase-car') {
            document.getElementById('showcase-for-auction').addEventListener('change', (e) => {
                document.getElementById('auction-fields').classList.toggle('hidden', !e.target.checked);
            });
        } else if (pageId === 'chat' && chatProductId) {
            setupChatPage(chatProductId);
        }

        mobileNav.classList.remove('open');
        if (!document.getElementById('cart-sidebar').classList.contains('open')) {
            cartOverlay.classList.add('hidden');
        }
    }

    function renderUserProfilePage(userId) {
        const user = allUsers[userId];
        if (!user) { showPage('home'); return; }

        document.getElementById('user-profile-header-name').textContent = `${user.name}'s Profile`;
        document.getElementById('user-profile-header-name').dataset.userId = userId;
        document.getElementById('user-profile-avatar').src = user.avatar;
        document.getElementById('user-profile-bio-name').textContent = user.name;
        document.getElementById('user-profile-bio').textContent = user.bio;
        
        const userCars = showcaseCars.filter(c => c.ownerId === userId);
        const userStoreProducts = allProducts.filter(p => p.ownerId === userId);

        renderShowcaseCars(userCars, document.getElementById('user-profile-showcase-grid'));
        renderProducts(userStoreProducts, document.getElementById('user-profile-products-grid'));

        document.getElementById('no-user-cars-message').classList.toggle('hidden', userCars.length > 0);
        document.getElementById('no-user-products-message').classList.toggle('hidden', userStoreProducts.length > 0);
    }

    function renderLikedItemsPage() {
        const likedItemsGrid = document.getElementById('liked-items-grid');
        const noLikedItemsMessage = document.getElementById('no-liked-items-message');
        if (!likedItemsGrid || !noLikedItemsMessage) return;

        const likedStoreProducts = allProducts.filter(p => likedItems.includes(p.id));
        const likedShowcaseCars = showcaseCars.filter(c => likedItems.includes(c.id));

        likedItemsGrid.innerHTML = '';
        
        if (likedShowcaseCars.length > 0) {
            likedItemsGrid.innerHTML += '<h3 class="text-2xl font-bold col-span-full mb-4">Liked Showcase Cars</h3>';
            const carsContainer = document.createElement('div');
            carsContainer.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8';
            renderShowcaseCars(likedShowcaseCars, carsContainer);
            likedItemsGrid.appendChild(carsContainer);
        }
        
        if (likedStoreProducts.length > 0) {
            likedItemsGrid.innerHTML += '<h3 class="text-2xl font-bold col-span-full mb-4">Liked Products</h3>';
            const productsContainer = document.createElement('div');
            productsContainer.className = 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8';
            renderProducts(likedStoreProducts, productsContainer);
            likedItemsGrid.appendChild(productsContainer);
        }

        noLikedItemsMessage.classList.toggle('hidden', likedStoreProducts.length > 0 || likedShowcaseCars.length > 0);
    }
    
    function setupLoginForm() {
        const showLoginBtn = document.getElementById('show-login');
        const showSignupBtn = document.getElementById('show-signup');
        const loginForm = document.getElementById('login-form-inner');
        const signupForm = document.getElementById('signup-form-inner');
        const switchToForm = (formToShow) => {
            if (formToShow === 'login') {
                loginForm.classList.add('active');
                loginForm.classList.remove('hidden');
                signupForm.classList.remove('active');
                signupForm.classList.add('hidden');
                showLoginBtn.classList.add('border-amber-500');
                showSignupBtn.classList.remove('border-amber-500');
            } else {
                signupForm.classList.add('active');
                signupForm.classList.remove('hidden');
                loginForm.classList.remove('active');
                loginForm.classList.add('hidden');
                showSignupBtn.classList.add('border-amber-500');
                showLoginBtn.classList.remove('border-amber-500');
            }
        };
        showLoginBtn.addEventListener('click', (e) => { e.preventDefault(); switchToForm('login'); });
        showSignupBtn.addEventListener('click', (e) => { e.preventDefault(); switchToForm('signup'); });
        document.getElementById('switch-to-signup').addEventListener('click', (e) => { e.preventDefault(); switchToForm('signup'); });
        document.getElementById('switch-to-login-inner').addEventListener('click', (e) => { e.preventDefault(); switchToForm('login'); });
        switchToForm('login');
    }

    function setupChatPage(productId) {
        const product = allProducts.find(p => p.id === productId);
        if (!product) { showPage('products'); return; }
        const owner = allUsers[product.ownerId] || { name: 'Seller', avatar: 'https://placehold.co/80x80' };

        document.getElementById('chat-header-title').textContent = `Chat with ${owner.name}`;
        document.getElementById('chat-return-btn').dataset.productId = productId;
        document.getElementById('seller-chat-avatar').src = owner.avatar;
        document.getElementById('seller-chat-name').textContent = owner.name;
        document.getElementById('view-seller-full-profile-btn').dataset.userId = product.ownerId;
    }

    function showMessage(message, type) {
        if (!globalMessageBox) return;
        globalMessageBox.textContent = message;
        globalMessageBox.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 p-4 rounded-lg shadow-xl text-white z-[1001] opacity-0 transition-opacity duration-300';
        
        if (type === 'error') globalMessageBox.classList.add('bg-red-600');
        else if (type === 'success') globalMessageBox.classList.add('bg-green-600');
        else globalMessageBox.classList.add('bg-blue-600');

        globalMessageBox.classList.remove('hidden');
        setTimeout(() => globalMessageBox.classList.add('opacity-100'), 10);
        setTimeout(() => {
            globalMessageBox.classList.remove('opacity-100');
            setTimeout(() => globalMessageBox.classList.add('hidden'), 300);
        }, 3000);
    }

    async function deleteItem(itemId, itemType) {
        const confirmed = await showConfirmation(`Are you sure you want to delete this ${itemType}? This action cannot be undone.`);
        if (confirmed) {
            if (itemType === 'product') {
                userProducts = userProducts.filter(p => p.id !== itemId);
                localStorage.setItem('userProducts', JSON.stringify(userProducts));
                allProducts = allProducts.filter(p => p.id !== itemId);
            } else if (itemType === 'showcase') {
                userShowcaseCars = userShowcaseCars.filter(c => c.id !== itemId);
                localStorage.setItem('userShowcaseCars', JSON.stringify(userShowcaseCars));
                showcaseCars = showcaseCars.filter(c => c.id !== itemId);
            }
            
            likedItems = likedItems.filter(id => id !== itemId);
            localStorage.setItem('likedItems', JSON.stringify(likedItems));
            
            showMessage(`${itemType.charAt(0).toUpperCase() + itemType.slice(1)} deleted successfully!`, 'success');
            showPage('profile');
        }
    }

    function handleFormSubmissions(e) {
        e.preventDefault();
        const form = e.target;
        
        if (form.id === 'add-product-form') {
            const formData = new FormData(form);
            const newProduct = {
                id: 'up' + Date.now(),
                name: formData.get('name'),
                price: parseFloat(formData.get('price')),
                images: formData.get('images').split('\n').filter(url => url.trim() !== ''),
                category: formData.get('category'),
                location: formData.get('location'),
                description: formData.get('description'),
                ownerId: 'user_guest', // Hardcoded for demo
                contact: formData.get('seller_contact_number') || '',
            };
            if (newProduct.category === 'cars') {
                Object.assign(newProduct, {
                    car_model: formData.get('car_model'),
                    car_year: formData.get('car_year'),
                    car_condition: formData.get('car_condition'),
                    car_type: formData.get('car_type'),
                    car_mileage: formData.get('car_mileage'),
                });
            }
            userProducts.push(newProduct);
            allProducts.push(newProduct);
            localStorage.setItem('userProducts', JSON.stringify(userProducts));
            showMessage('Product added successfully!', 'success');
            showPage('profile');
        }
        
        if (form.id === 'add-showcase-car-form') {
            const formData = new FormData(form);
            const newCar = {
                id: 'usc' + Date.now(),
                type: 'tuner', // Default type for user-added cars
                ownerId: 'user_guest',
                name: formData.get('name'),
                images: formData.get('images').split('\n').filter(url => url.trim() !== ''),
                description: formData.get('description'),
                details: 'User submitted car.',
                likes: 0,
                isForAuction: formData.get('for_auction') === 'on',
                auctionId: null
            };
            if (newCar.isForAuction) {
                // In a real app, create a new auction record
                showMessage('Car submitted for showcase and auction!', 'success');
            } else {
                showMessage('Car submitted for showcase!', 'success');
            }
            userShowcaseCars.push(newCar);
            showcaseCars.push(newCar);
            localStorage.setItem('userShowcaseCars', JSON.stringify(userShowcaseCars));
            showPage('profile');
        }
    }

    function init() {
        document.body.addEventListener('click', async function(e) {
            const pageLink = e.target.closest('[data-page-link]');
            const imageTrigger = e.target.closest('.image-modal-trigger');
            const addToCartBtn = e.target.closest('.add-to-cart-btn');
            const removeFromCartBtn = e.target.closest('.remove-from-cart-btn');
            const cartIcon = e.target.closest('#cart-icon-button');
            const closeCartBtn = e.target.closest('#close-cart-btn, #cart-overlay');
            const imageViewerClose = e.target.closest('#image-viewer-close, #image-viewer-overlay');
            const imageViewerNav = e.target.closest('#image-viewer-prev, #image-viewer-next');
            const menuBtn = e.target.closest('#mobile-menu-button, #mobile-nav-close');
            const themeToggle = e.target.closest('#theme-toggle');
            const addProductBtn = e.target.closest('#add-product-btn');
            const addShowcaseCarBtn = e.target.closest('#add-showcase-car-btn');
            const deleteItemBtn = e.target.closest('.delete-item-btn');
            const chatBtn = e.target.closest('#modal-chat-seller-btn');
            const likeBtn = e.target.closest('.like-button');
            const tabBtn = e.target.closest('.tab-button');
            const viewAuctionBtn = e.target.closest('.view-auction-btn');
            const placeBidBtn = e.target.closest('#auction-place-bid-btn');
            const donateBtn = e.target.closest('.donate-btn');
            const giftItem = e.target.closest('.gift-item');
            const donationClose = e.target.closest('.donation-modal-close, .donation-modal-overlay');
            const chatReturnBtn = e.target.closest('#chat-return-btn');
            const userProfileBackBtn = e.target.closest('#user-profile-back-btn');

            if (pageLink) {
                e.preventDefault();
                showPage(pageLink.dataset.pageLink, pageLink.dataset.category || pageLink.dataset.userId);
            } else if (imageTrigger) {
                openImageViewer(imageTrigger.dataset.elementId, imageTrigger.dataset.elementType);
            } else if (addToCartBtn) {
                e.stopPropagation();
                addToCart(addToCartBtn.dataset.productId);
                showMessage('Product added to cart!', 'success');
            } else if (removeFromCartBtn) {
                cart = cart.filter(item => item.id !== removeFromCartBtn.dataset.productId);
                updateCart();
            } else if (cartIcon) {
                document.getElementById('cart-sidebar').classList.add('open');
                cartOverlay.classList.remove('hidden');
            } else if (closeCartBtn) {
                document.getElementById('cart-sidebar').classList.remove('open');
                if (!mobileNav.classList.contains('open')) cartOverlay.classList.add('hidden');
            } else if (imageViewerClose) {
                imageViewerModal.classList.add('hidden');
            } else if (imageViewerNav) {
                navigateImageViewer(imageViewerNav.id === 'image-viewer-next' ? 1 : -1);
            } else if (menuBtn) {
                mobileNav.classList.toggle('open');
                cartOverlay.classList.toggle('hidden', !mobileNav.classList.contains('open'));
            } else if (themeToggle) {
                htmlElement.classList.toggle('dark');
                localStorage.setItem('theme', htmlElement.classList.contains('dark') ? 'dark' : 'light');
            } else if (addProductBtn) {
                showPage('add-product');
            } else if (addShowcaseCarBtn) {
                showPage('add-showcase-car');
            } else if (deleteItemBtn) {
                e.stopPropagation();
                deleteItem(deleteItemBtn.dataset.itemId, deleteItemBtn.dataset.itemType);
            } else if (chatBtn) {
                showPage('chat', chatBtn.dataset.productId);
            } else if (likeBtn) {
                e.stopPropagation();
                toggleLike(likeBtn.dataset.itemId);
            } else if (tabBtn) {
                document.querySelectorAll('.tab-button').forEach(b => b.classList.remove('active'));
                tabBtn.classList.add('active');
                renderRateMyCarPageContent(tabBtn.dataset.tab);
            } else if (viewAuctionBtn) {
                showPage('auction-details', viewAuctionBtn.dataset.auctionId);
            } else if (placeBidBtn) {
                placeBid(placeBidBtn.dataset.auctionId);
            } else if (donateBtn) {
                e.stopPropagation();
                openDonationModal(donateBtn.dataset.carId);
            } else if (giftItem) {
                processDonation(giftItem.dataset.giftId, giftItem.dataset.carId);
            } else if (donationClose) {
                donationModal.classList.add('hidden');
            } else if (chatReturnBtn) {
                showPage('products');
            } else if (userProfileBackBtn) {
                showPage(lastVisitedPage.key, ...lastVisitedPage.params);
            }
        });
        
        document.body.addEventListener('submit', handleFormSubmissions);

        const hash = window.location.hash.replace('#page-', '');
        if (hash.startsWith('category-products-')) {
            const categoryKey = hash.replace('category-products-', '');
            showPage('category-products', categoryKey);
        } else if (hash) {
            showPage(hash);
        } else {
            showPage('home');
        }
        
        updateCart();
    }

    init();
});
