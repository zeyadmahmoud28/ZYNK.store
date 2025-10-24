const products=[
  { id:1,title:"سيروم فيتامين سي 30 مل",price:199,img:"https://elghazawy.com/storage/167126/Starville-Vitamin-C-Serum-30-ml.webp" },
  { id:2,title:"حافظة موبايل سيليكون",price:89,img:"https://th.bing.com/th/id/OIP.zDLOM1ah5ZaBA4Fo03lx9gHaI4?o=7rm-3" },
  { id:3,title:"طقم ملاقيف مطبخ ذكي",price:129,img:"https://th.bing.com/th/id/OIP.KsVLPjMBoVRf2cQIBYze9wHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id:4,title:"ساعة رياضية",price:499,img:"https://m.media-amazon.com/images/I/71trRhOqqjL._AC_UF1000,1000_QL80_.jpg" }
];
let cart=[];
const productsEl=document.getElementById("products");
const cartCount=document.getElementById("cart-count");
const openCartBtn=document.getElementById("open-cart");
const cartModal=document.getElementById("cart-modal");
const closeCartBtn=document.getElementById("close-cart");
const cartItemsEl=document.getElementById("cart-items");
const cartTotalEl=document.getElementById("cart-total");
const checkoutBtn=document.getElementById("checkout-btn");
const checkoutModal=document.getElementById("checkout-modal");
const closeCheckoutBtn=document.getElementById("close-checkout");
const checkoutForm=document.getElementById("checkout-form");
const instapayBox=document.getElementById("instapay-box");
const instapayAmount=document.getElementById("instapay-amount");
const instapayLink=document.getElementById("instapay-link");

function escapeHtml(s){if(!s)return"";return s.replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}

function renderProducts(){
  productsEl.innerHTML="";
  products.forEach(p=>{
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`<img src="${p.img}" alt="${escapeHtml(p.title)}">
    <h4>${escapeHtml(p.title)}</h4>
    <p class="price">${p.price} ج.م</p>
    <div class="actions">
      <button class="btn ghost" onclick="addToCart(${p.id})">أضف للسلة</button>
      <button class="btn" onclick="quickView(${p.id})">عرض سريع</button>
    </div>`;
    productsEl.appendChild(card);
  });
}

function addToCart(id){
  const prod=products.find(x=>x.id===id);
  if(!prod)return;
  const existing=cart.find(i=>i.id===id);
  if(existing)existing.qty++;
  else cart.push({...prod,qty:1});
  updateCartUI();
}

function quickView(id){
  const p=products.find(x=>x.id===id);
  if(!p)return alert("منتج غير موجود");
  alert(`${p.title}\nالسعر: ${p.price} ج.م`);
}

function updateCartUI(){
  cartCount.textContent=cart.reduce((s,i)=>s+i.qty,0);
  cartItemsEl.innerHTML="";
  cart.forEach(item=>{
    const div=document.createElement("div");
    div.className="cart-item";
    div.innerHTML=`<img src="${item.img}" alt="${escapeHtml(item.title)}">
    <div style="flex:1">
      <div><strong>${escapeHtml(item.title)}</strong></div>
      <div class="qty">
        <button class="btn ghost" onclick="changeQty(${item.id}, -1)">-</button>
        <span style="min-width:28px;text-align:center">${item.qty}</span>
        <button class="btn ghost" onclick="changeQty(${item.id}, 1)">+</button>
        <span style="margin-left:8px">${item.price*item.qty} ج.م</span>
      </div>
    </div>
    <button class="btn" onclick="removeItem(${item.id})">حذف</button>`;
    cartItemsEl.appendChild(div);
  });
  cartTotalEl.textContent=cart.reduce((s,i)=>s+i.price*i.qty,0);
}

function changeQty(id,delta){
  const it=cart.find(x=>x.id===id);
  if(!it)return;
  it.qty+=delta;
  if(it.qty<=0) cart=cart.filter(x=>x.id!==id);
  updateCartUI();
}

function removeItem(id){cart=cart.filter(x=>x.id!==id);updateCartUI();}

openCartBtn.addEventListener("click",()=>cartModal.classList.remove("hidden"));
closeCartBtn.addEventListener("click",()=>cartModal.classList.add("hidden"));

checkoutBtn.addEventListener("click",()=>{
  if(cart.length===0)return alert("السلة فاضية");
  cartModal.classList.add("hidden");
  checkoutModal.classList.remove("hidden");
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  instapayAmount.textContent=total;
  instapayLink.href=`https://ipn.eg/S/zeyadelshity2006/instapay/0PKuUA?amount=${total}`;
  instapayBox.classList.remove("hidden");
});

closeCheckoutBtn.addEventListener("click",()=>checkoutModal.classList.add("hidden"));

checkoutForm.addEventListener("submit",function(e){
  e.preventDefault();
  const name=document.getElementById("customer-name").value.trim();
  const phone=document.getElementById("customer-phone").value.trim();
  const address=document.getElementById("customer-address").value.trim();
  const note=document.getElementById("customer-note").value.trim();
  if(!name||!phone||!address)return alert("اكمل البيانات");
  const itemsText=cart.map(it=>`${it.title} x${it.qty} = ${it.price*it.qty} ج.م`).join("\n");
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const message=`طلب جديد من ${name}
رقم: ${phone}
العنوان: ${address}

المنتجات:
${itemsText}

المجموع: ${total} ج.م

ملاحظات:
${note||"-"}

طريقة الدفع: دفع عند الاستلام (COD)`;
  const merchantNumber="201559504288";
  const waUrl=`https://wa.me/${merchantNumber}?text=${encodeURIComponent(message)}`;
  window.open(waUrl,"_blank");
  alert("سيتم فتح واتساب لإرسال الطلب. تأكد من إكمال الإرسال هناك.");
});

renderProducts();
updateCartUI();
