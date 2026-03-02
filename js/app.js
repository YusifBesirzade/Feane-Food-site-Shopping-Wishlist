// Mobil menubar
function openmenu() {
    let menubar = document.getElementById('menubar')
    if (menubar.style.top == "-100%") {
        menubar.style.top = 0
    }
    else {
        menubar.style.top = "-100%"
    }
}
// End

// pizzacard data start
let pizzacards = document.getElementById('pizzacards')

class pizzaproduct {
    constructor(img, ad, endirim) {
        this.img = img;
        this.ad = ad;
        this.endirim = endirim;
    }
    showProduct() {
        return `
          <div class="card flex items-center gap-4 p-3 rounded-4xl xl:w-[500px] h-[200px] bg-[#222831] ">
                    <div>
                        <img class="w-[140px] rounded-full border border-4 border-[#f8b525] transform transition duration-300 hover:scale-110" src="${this.img}" alt="pizza1">
                    </div>
                    <div class="text flex flex-col gap-3 text-white text-xl">
                        <h2>${this.ad}</h2>
                        <p>${this.endirim}</p>
                        <button class="bg-[#f8b525] text-white px-6 py-2 rounded-3xl cursor-pointer">Order Now <i class="fa-solid fa-cart-shopping text-white"></i></button>
                    </div>
          </div>`;
    }
}

let allpizzaproduct = [
    new pizzaproduct('https://themewagon.github.io/feane/images/o1.jpg', 'Tasty Thursdays', '20% Off'),
    new pizzaproduct('https://themewagon.github.io/feane/images/o2.jpg', 'Pizza Days', '15% Off'),
];

for (let i = 0; i < allpizzaproduct.length; i++) {
    pizzacards.innerHTML += allpizzaproduct[i].showProduct();
}
// end


// ourmenu data start
let menucards = document.getElementById('menucards')

class menuproduct {
    constructor(id, img, title, price) {
        this.id = id;
        this.img = img;
        this.title = title;
        this.price = price;
    }

    showmenuproduct() {
        return `
        <div id="${this.id}" class="menucard xl:w-[350px] h-[500px] rounded-full">
                    <div class="img bg-[#f1f2f3] h-[250px] flex flex-col items-center justify-center">
                        <img class="w-[200px] mx-auto transform transition duration-300 hover:scale-115 rounded-full" src="${this.img}" alt="menuimg">
                    </div>
                    <div class="bg-[#222831] text-white h-[220px] flex flex-col justify-center gap-3 p-5">
                        <div class="text flex flex-col gap-2">
                            <h3 class="text-2xl">${this.title}</h3>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In, dignissimos id tempore quam ea eligendi?</p>
                        </div>
                        <div class="buttons flex items-center justify-between">
                             <p>${this.price}</p>
                             <div class="btn flex items-center gap-2">
                                 <button onclick="addsevimli(${this.id})" class="bg-[#fda5d5] text-[#e91582] px-3 py-2 rounded-3xl cursor-pointer"><i class="fa-regular fa-heart"></i></button>
                                 <button onclick="addbasket(${this.id})" class="bg-[#f8b525] text-white px-3 py-2 rounded-3xl cursor-pointer"><i class="fa-solid fa-cart-shopping text-white"></i></button>
                             </div>
                        </div>
                    </div>
        </div>
        `
    }
}


let allmenuproduct = [
    new menuproduct(1, "https://pngimg.com/d/kebab_PNG19.png", "Ət Dönəri", "6.50$"),
    new menuproduct(2, "https://png.pngtree.com/png-clipart/20250107/original/pngtree-top-view-of-a-margherita-pizza-png-image_18848224.png", "Pizza Margarita", "12.00$"),
    new menuproduct(3, "https://png.pngtree.com/png-vector/20241105/ourmid/pngtree-a-big-burger-image-png-image_14284780.png", "Big Burger", "8.90$"),
    new menuproduct(4, "https://pngimg.com/d/kebab_PNG51.png", "Şiş Kabab", "10.00$"),
    new menuproduct(5, "https://pngimg.com/d/shawarma_PNG12.png", "Toyuq Şaurma", "6.00$"),
    new menuproduct(6, "https://www.olahmacun.com.tr/upload/02_12.png", "Lahmacun", "4.50$"),
    new menuproduct(7, "https://png.pngtree.com/png-vector/20250205/ourmid/pngtree-a-delicious-tasty-hot-dog-sandwich-png-image_15387190.png", "Hot Dog", "5.00$"),
    new menuproduct(8, "https://pngimg.com/uploads/steak/steak_PNG26.png", "Antrikot Steak", "25.00$"),
    new menuproduct(9, "https://png.pngtree.com/png-clipart/20250622/original/pngtree-fried-chicken-bucket-isolated-on-transparent-background-png-image_21218663.png", "Çıtır Toyuq", "9.00$"),
    new menuproduct(10, "https://www.ilovefish.com.tr/sites/default/files/2022-09/website_680x480_0609_680x480_balikkokorec.png", "Kokoreç", "14.00$"),
    new menuproduct(11, "https://mcdonalds.az/images/4ea2b64f4f0638f7f6ca361290f357e6.png", "Kartof Fri", "3.50$"),
    new menuproduct(12, "https://png.pngtree.com/png-vector/20240117/ourmid/pngtree-turkish-pita-lunch-pide-flat-png-image_11453586.png", "Pide", "11.00$"),
    new menuproduct(13, "https://sakura-restaurant.ru/wp-content/uploads/2022/06/set-botan.png", "Sushi Set", "20.00$"),
    new menuproduct(14, "https://png.pngtree.com/png-vector/20241122/ourmid/pngtree-fresh-caesar-salad-with-juicy-grilled-chicken-strips-png-image_14407381.png", "Sezar Salatı", "7.50$"),
    new menuproduct(15, "https://pngimg.com/uploads/pancake/pancake_PNG12.png", "Ballı Pankek", "6.00$")
];

for (let i = 0; i < allmenuproduct.length; i++) {
    menucards.innerHTML += allmenuproduct[i].showmenuproduct();
}
// end


// Sebet Start
let sebet = [];
let sebetlist = document.getElementById('sebetlist')

function addbasket(id) {
    sebet.push(id);
    showsebet();
}

console.log(sebet)

function showsebet() {
    sebetlist.innerHTML = ""
    sebetlist.innerHTML = sebet.map((id, item) => {
        const menuproduct = allmenuproduct.find(p => p.id === id)

        return `
        <div id="${menuproduct.id}" class="menucard xl:w-[450px] rounded-full xl:px-5">
                <div class="flex items-center flex-col xl:flex-row gap-5">
                     <div class="img xl:h-[250px] flex flex-col items-center xl:justify-center">
                        <img class="w-[150px] xl:w-[400px] mx-auto transform transition duration-300 hover:scale-115 rounded-full" src="${menuproduct.img}" alt="menuimg">
                    </div>
                     <div class="text flex flex-col gap-2">
                            <h3 class="text-2xl">${menuproduct.title}</h3>
                            <p>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div class="flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <i class="fa-solid fa-minus cursor-pointer" onclick="sebetsayazalt(${item})"></i>
                            <span id="sebetcount-${item}">1</span>
                            <i class="fa-solid fa-plus cursor-pointer" onclick="sebetsayartir(${item})"></i>
                            <span id="newsebetprice">${menuproduct.price}</span>
                        </div>
                        <div class="closeicon cursor-pointer">
                            <i class="fa-solid fa-x text-red-600" onclick="removesebet()"></i>
                        </div>
                    </div>
                </div>
        </div>
        `;
    })
    .join("")
}
// End

// Sevimli Start
let modelsevimli = document.getElementById('modelsevimli')
let sevimli = [];
let sevimlilist = document.getElementById('sevimlilist')

function addsevimli(id) {
    sevimli.push(id);
    showsevimli();
}

function showsevimli() {
    sevimlilist.innerHTML = "";
    sevimlilist.innerHTML = sevimli.map((id, item) => {
        const menuproduct = allmenuproduct.find(s => s.id === id)

        return `
        <div id="${menuproduct.id}" class="menucard xl:w-[450px] rounded-full xl:px-5">
                <div class="flex items-center flex-col xl:flex-row gap-5">
                     <div class="img xl:h-[250px] flex flex-col items-center xl:justify-center">
                        <img class="w-[150px] xl:w-[400px] mx-auto transform transition duration-300 hover:scale-115 rounded-full" src="${menuproduct.img}" alt="menuimg">
                    </div>
                     <div class="text flex flex-col gap-2">
                            <h3 class="text-2xl">${menuproduct.title}</h3>
                            <p>Lorem ipsum dolor sit amet.</p>
                    </div>
                    <div class="flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <i class="fa-solid fa-minus cursor-pointer" onclick="sevimlisayazalt(${item})"></i>
                            <span id="sevimlicount-${item}">1</span>
                            <i class="fa-solid fa-plus cursor-pointer" onclick="sevimlisayartir(${item})"></i>
                            <span id="newsevimliprice">${menuproduct.price}</span>
                        </div>
                        <div class="closeicon cursor-pointer">
                            <i class="fa-solid fa-x text-red-600" onclick="removesevimli()"></i>
                        </div>
                    </div>
                </div>
        </div>
        `;
    })
    .join("")
}
// End

// Sebet and Sevimli Open
function opensebet() {
    let modelsebet = document.getElementById('modelsebet')
    modelsebet.style.display === 'none' ?  modelsebet.style.display = 'block' :  modelsebet.style.display ='none'
}

function opensevimli() {
    let modelsevimli = document.getElementById('modelsevimli')
    modelsevimli.style.display === 'none' ?  modelsevimli.style.display = 'block' :  modelsevimli.style.display = 'none'
}
// End

// Sebet and Sevimli Product remove
function removesebet(id) {
sebet.pop(id)
showsebet()
}

function removesevimli(id) {
sevimli.pop(id)
showsevimli()
}
// End

// Sebet and Sevimli Product Count 
function sebetsayazalt(item) {
const sebetspan = document.getElementById(`sebetcount-${item}`)
let sebetsay = +sebetspan.innerHTML
let newsebetprice = document.getElementById('newsebetprice')
if(sebetsay > 1) {
    sebetsay--
    newsebetprice.innerHTML = +menuproduct.price * sebetsay 
    sebetspan.innerHTML = sebetsay
}
else {
    removesebet(item)
}
}

function sebetsayartir(item) {
    const sebetspan = document.getElementById(`sebetcount-${item}`)
    let sebetsay = +sebetspan.innerHTML
    let newsebetprice = document.getElementById('newsebetprice')
    sebetsay++
    newsebetprice.innerHTML = +menuproduct.price * sebetsay 
    sebetspan.innerHTML = sebetsay
}

function sevimlisayazalt(item) {
const sevimlispan = document.getElementById(`sevimlicount-${item}`)
let sevimlisay = +sevimlispan.innerHTML
let newsevimliprice = document.getElementById('newsevimliprice')
if(sevimlisay > 1) {
    sevimlisay--
    newsevimliprice.innerHTML = +menuproduct.price * sevimlisay 
    sevimlispan.innerHTML = sevimlisay
}
else {
    removesevimli(item)
}
}

function sevimlisayartir(item) {
    const sevimlispan = document.getElementById(`sevimlicount-${item}`)
    let sevimlisay = +sevimlispan.innerHTML
    let newsevimliprice = document.getElementById('newsevimliprice')
    sevimlisay++
    newsevimliprice.innerHTML = +menuproduct.price * sevimlisay 
    sevimlispan.innerHTML = sevimlisay
}
// End